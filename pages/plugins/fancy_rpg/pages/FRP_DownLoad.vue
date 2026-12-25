<script setup lang="ts">
const { t } = useLang()
const releases = [{ version: '1.0.3', date: '2023/08/13' }, { version: '1.0.2', date: '2023/08/04' }]
</script>

<template>
  <h1>{{ t(['Download', '下載', '下载']) }}</h1>
  <GetFromCommunity />
  <table>
    <thead><tr><th>{{ t(['Version', '版本', '版本']) }}</th><th>{{ t(['Released', '發布時間', '发布时间']) }}</th></tr></thead>
    <tbody><tr v-for="r in releases" :key="r.version"><th scope="row">{{ r.version }}</th><td>{{ r.date }}</td></tr></tbody>
  </table>
</template>
