<script setup lang="ts">
import { findNavItem, findProduct } from '~/utils/docs'

const props = defineProps<{ product: string; pages: Record<string, () => Promise<any>> }>()

const { t } = useLang()
const route = useRoute()
const product = findProduct(props.product)
const items = product.nav.flatMap(g => g.items)

// 檔名就是頁面 id，例如 ./pages/config/UCP_Config_GUI.vue -> UCP_Config_GUI
const views = Object.fromEntries(Object.entries(props.pages).map(([file, load]) =>
  [file.split('/').pop()!.replace('.vue', ''), defineAsyncComponent(load)]))

const pageId = computed(() => {
  const id = String(route.query.page ?? '')
  return Object.hasOwn(views, id) ? id : items[0].id
})
const current = computed(() => findNavItem(product, pageId.value) ?? items[0])
const isChild = computed(() => current.value.id !== pageId.value)
const childName = computed(() => pageId.value.split('_').slice(2).join(' '))
const index = computed(() => items.indexOf(current.value))
const link = (id: string) => ({ path: product.path, query: { page: id } })

const drawer = ref(false)
const search = ref('')
const groups = computed(() => {
  const q = search.value.trim().toLowerCase()
  return product.nav
    .map(g => ({ ...g, items: q ? g.items.filter(i => `${t(i.label)} ${i.id}`.toLowerCase().includes(q)) : g.items }))
    .filter(g => g.items.length)
})

useHead({ title: () => `${isChild.value ? childName.value : t(current.value.label)} - ${product.name} | FancyWeb` })
useSeoMeta({ description: () => t(product.summary), ogTitle: () => `${product.name} | FancyWeb`, ogDescription: () => t(product.summary) })

// 程式碼區塊的複製按鈕
const content = ref<HTMLElement>()
let observer: MutationObserver | undefined
const addCopyButtons = () => {
  content.value?.querySelectorAll('pre:not([data-copy])').forEach((pre) => {
    pre.setAttribute('data-copy', '')
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-btn'
    button.textContent = t(['Copy', '複製', '复制', 'コピー', '복사'])
    button.onclick = async () => {
      await navigator.clipboard.writeText(pre.querySelector('code')?.textContent?.trim() ?? '')
      button.textContent = t(['Copied', '已複製', '已复制', 'コピーしました', '복사됨'])
      setTimeout(() => { button.textContent = t(['Copy', '複製', '复制', 'コピー', '복사']) }, 1500)
    }
    pre.append(button)
  })
}
onMounted(() => {
  addCopyButtons()
  observer = new MutationObserver(addCopyButtons)
  observer.observe(content.value!, { childList: true, subtree: true })
})
onBeforeUnmount(() => observer?.disconnect())
// 切換語言時一起更新按鈕文字
watch(() => t(['Copy', '複製', '复制', 'コピー', '복사']), (label) => {
  content.value?.querySelectorAll('.copy-btn').forEach((button) => { button.textContent = label })
})

watch(pageId, () => { drawer.value = false; window.scrollTo(0, 0) })
</script>

<template>
  <div class="docs">
    <button type="button" class="drawer-btn" :aria-expanded="drawer" aria-controls="docs-sidebar" @click="drawer = !drawer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
      <span>{{ product.name }}</span><span class="drawer-current">{{ t(current.label) }}</span>
    </button>
    <div v-if="drawer" class="drawer-backdrop" @click="drawer = false" />

    <aside id="docs-sidebar" class="docs-sidebar" :class="{ open: drawer }">
      <p class="docs-sidebar-title">{{ product.name }}</p>
      <input v-if="items.length > 8" v-model="search" type="search" class="docs-search" :placeholder="t(['Filter pages', '篩選頁面', '筛选页面', 'ページを絞り込む', '페이지 필터'])" :aria-label="t(['Filter pages', '篩選頁面', '筛选页面', 'ページを絞り込む', '페이지 필터'])">
      <nav :aria-label="product.name">
        <section v-for="(group, i) in groups" :key="i">
          <h2 v-if="group.label">{{ t(group.label) }}</h2>
          <ul>
            <li v-for="item in group.items" :key="item.id">
              <NuxtLink :to="link(item.id)" :class="{ active: item.id === current.id }" :aria-current="item.id === pageId ? 'page' : undefined">{{ t(item.label) }}</NuxtLink>
            </li>
          </ul>
        </section>
        <p v-if="!groups.length" class="docs-empty">{{ t(['No matching pages', '沒有符合的頁面', '没有符合的页面', '一致するページがありません', '일치하는 페이지가 없습니다']) }}</p>
        <a v-if="product.link" class="docs-external" :href="product.link.url" target="_blank" rel="noopener">
          {{ product.link.label }}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
        </a>
      </nav>
    </aside>

    <main ref="content" class="docs-main">
      <nav v-if="isChild" class="docs-back">
        <NuxtLink :to="link(current.id)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>{{ t(current.label) }}</NuxtLink>
      </nav>
      <article :key="pageId" class="doc-content">
        <component :is="views[pageId]" />
      </article>
      <nav v-if="!isChild && items.length > 1" class="docs-pager" :aria-label="t(['Previous and next page', '上一頁與下一頁', '上一页与下一页', '前後のページ', '이전 및 다음 페이지'])">
        <NuxtLink v-if="index > 0" :to="link(items[index - 1].id)"><small>{{ t(['Previous', '上一頁', '上一页', '前へ', '이전']) }}</small>{{ t(items[index - 1].label) }}</NuxtLink>
        <NuxtLink v-if="index < items.length - 1" class="next" :to="link(items[index + 1].id)"><small>{{ t(['Next', '下一頁', '下一页', '次へ', '다음']) }}</small>{{ t(items[index + 1].label) }}</NuxtLink>
      </nav>
    </main>
  </div>
</template>
