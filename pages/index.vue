<script setup lang="ts">
import { contact, findProduct, kinds, newTab, products } from '~/utils/docs'

const { t } = useLang()
const unreal = findProduct('unreal_core')
useHead({ title: 'FancyWeb' })
const description = () => t(['Documentation for the UnrealCore and Fancy Minecraft plugins and mods.', 'UnrealCore 與 Fancy 系列 Minecraft 插件、模組的說明文件。', 'UnrealCore 与 Fancy 系列 Minecraft 插件、模组的说明文档。', 'UnrealCore と Fancy シリーズの Minecraft プラグイン・MOD のドキュメントです。', 'UnrealCore 및 Fancy 시리즈 Minecraft 플러그인과 모드의 문서입니다.'])
useSeoMeta({ description, ogTitle: 'FancyWeb', ogDescription: description })
</script>

<template>
  <main class="home">
    <section class="hero">
      <img src="/icon.svg" alt="" width="72" height="72">
      <h1>FancyWeb</h1>
      <p>{{ t(['Documentation for the UnrealCore and Fancy Minecraft plugins and mods.', 'UnrealCore 與 Fancy 系列 Minecraft 插件、模組的說明文件。', 'UnrealCore 与 Fancy 系列 Minecraft 插件、模组的说明文档。', 'UnrealCore と Fancy シリーズの Minecraft プラグイン・MOD のドキュメントです。', 'UnrealCore 및 Fancy 시리즈 Minecraft 플러그인과 모드의 문서입니다.']) }}</p>
      <div class="hero-actions">
        <NuxtLink class="btn btn-primary" :to="unreal.path" target="_blank">{{ t(['Start with UnrealCore', '從 UnrealCore 開始', '从 UnrealCore 开始', 'UnrealCore から始める', 'UnrealCore로 시작하기']) }}</NuxtLink>
        <a class="btn" :href="contact.forum" target="_blank" rel="noopener">{{ t(['Forum', '論壇', '论坛', 'フォーラム', '포럼']) }}</a>
        <a class="btn" :href="contact.discord" target="_blank" rel="noopener">Discord</a>
        <a class="btn" :href="contact.qq" target="_blank" rel="noopener">QQ</a>
      </div>
    </section>

    <section v-for="kind in kinds" :key="kind.id" class="home-section">
      <h2>{{ t(kind.label) }}</h2>
      <p>{{ t(kind.note) }}</p>
      <ul class="cards">
        <li v-for="p in products.filter(p => p.kind === kind.id)" :key="p.id">
          <NuxtLink :to="p.path" :target="newTab(p.path)"><h3>{{ p.name }}</h3><p>{{ t(p.summary) }}</p></NuxtLink>
        </li>
      </ul>
    </section>
  </main>
</template>
