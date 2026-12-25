<script setup lang="ts">
const { t } = useLang()
const videos = [
  { id: 'RSzFdkb8HZ0', title: ['Installation and use', '安裝與使用', '安装与使用'] },
  { id: 'kH7gtJ_TSHY', title: ['Using the web editor', '網頁編輯器的用法', '网页编辑器的用法'] },
  { id: 'Ic5V2clz6cA', title: ['Development example', '開發範例', '开发示例'] },
  { id: 'sZLvneA74-0', title: 'UnrealChest 1.0' },
  { id: 'j8NEZIU_beQ', title: 'BetonQuestGUI 1.0' },
] as { id: string; title: string | [string, string, string] }[]
</script>

<template>
  <h1>{{ t(['Videos', '影片', '视频']) }}</h1>
  <section v-for="v in videos" :key="v.id">
    <h2>{{ t(v.title) }}</h2>
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" :title="t(v.title)" :src="`https://www.youtube.com/embed/${v.id}`" allow="encrypted-media; picture-in-picture" allowfullscreen />
    </div>
  </section>
</template>
