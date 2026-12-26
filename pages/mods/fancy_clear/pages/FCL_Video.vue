<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Videos', '影片', '视频', '動画', '동영상']) }}</p>
  <div class="grid grid-cols-1 lg:grid-cols-2">
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/UH1S7GxMkPU?si=cZn3X1ciFtGw5B6b" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/WDk1de9Fazo?si=Cyr_ZO6ikWgtAR88" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/Y688WcNHOp0?si=xzMDMv-W1c3enaDE" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  </div>

</template>

<style scoped>

</style>