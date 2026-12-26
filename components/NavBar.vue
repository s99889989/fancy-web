<script setup lang="ts">
import { contact, kinds, newTab, products } from '~/utils/docs'

const { t, control } = useLang()
const route = useRoute()
const open = ref<'' | 'products' | 'language'>('')
const root = ref<HTMLElement>()

const toggle = (menu: 'products' | 'language') => { open.value = open.value === menu ? '' : menu }
const pickLanguage = (language: string) => { control.setLanguage(language); open.value = '' }
const close = (event: Event) => {
  if (event instanceof KeyboardEvent ? event.key === 'Escape' : !root.value?.contains(event.target as Node)) open.value = ''
}

watch(() => route.fullPath, () => { open.value = '' })
onMounted(() => { document.addEventListener('click', close); document.addEventListener('keydown', close) })
onBeforeUnmount(() => { document.removeEventListener('click', close); document.removeEventListener('keydown', close) })
</script>

<template>
  <header ref="root" class="site-header">
    <div class="site-header-inner">
      <NuxtLink to="/" class="brand"><img src="/icon.svg" alt="" width="28" height="28">FancyWeb</NuxtLink>

      <button type="button" class="nav-btn" :aria-expanded="open === 'products'" aria-controls="products-menu" @click="toggle('products')">
        {{ t(['Docs', '文件', '文档', 'ドキュメント', '문서']) }}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>

      <div class="site-header-end">
        <a class="nav-btn nav-external" :href="contact.forum" target="_blank" rel="noopener">{{ t(['Forum', '論壇', '论坛', 'フォーラム', '포럼']) }}</a>
        <a class="nav-btn nav-external" :href="contact.discord" target="_blank" rel="noopener">Discord</a>
        <a class="nav-btn nav-external" :href="contact.qq" target="_blank" rel="noopener">QQ</a>
        <div class="relative">
          <button type="button" class="nav-btn" :aria-expanded="open === 'language'" aria-controls="language-menu" @click="toggle('language')">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
            <span class="lang-label">{{ control.data.display }}</span>
          </button>
          <ul v-show="open === 'language'" id="language-menu" class="menu-panel language-menu">
            <li v-for="(label, id) in control.languages" :key="id">
              <button type="button" :aria-current="control.data.language === id || undefined" @click="pickLanguage(id)">{{ label }}</button>
            </li>
          </ul>
        </div>
        <ThemeToggle />
      </div>
    </div>

    <nav v-show="open === 'products'" id="products-menu" class="menu-panel products-menu" :aria-label="t(['Products', '產品', '产品', '製品', '제품'])">
      <section v-for="kind in kinds" :key="kind.id" :class="`menu-${kind.id}`">
        <h2>{{ t(kind.label) }}</h2>
        <ul>
          <li v-for="p in products.filter(p => p.kind === kind.id)" :key="p.id">
            <NuxtLink :to="p.path" :target="newTab(p.path)" @click="open = ''" :aria-current="route.path === p.path ? 'page' : undefined">{{ p.name }}</NuxtLink>
          </li>
        </ul>
      </section>
      <section class="menu-contact">
        <h2>{{ t(['Community', '社群', '社群', 'コミュニティ', '커뮤니티']) }}</h2>
        <ul>
          <li><a :href="contact.forum" target="_blank" rel="noopener">{{ t(['Forum', '論壇', '论坛', 'フォーラム', '포럼']) }}</a></li>
          <li><a :href="contact.discord" target="_blank" rel="noopener">Discord</a></li>
          <li><a :href="contact.qq" target="_blank" rel="noopener">QQ</a></li>
        </ul>
      </section>
    </nav>
  </header>
</template>
