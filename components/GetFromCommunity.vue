<script setup lang="ts">
import { contact } from '~/utils/docs'
const { t } = useLang()
</script>

<template>
  <div class="callout">
    <p>{{ t(['The old Discord file links have expired. Get the files from our community:', '舊的 Discord 檔案連結已經失效，請到社群取得檔案：', '旧的 Discord 文件链接已经失效，请到社群获取文件：']) }}</p>
    <p class="callout-actions">
      <a class="btn" :href="contact.discord" target="_blank" rel="noopener">Discord</a>
      <a class="btn" :href="contact.qq" target="_blank" rel="noopener">QQ</a>
    </p>
  </div>
</template>
