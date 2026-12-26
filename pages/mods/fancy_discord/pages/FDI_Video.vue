<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Videos', '影片', '视频', '動画', '동영상']) }}</p>
  <div class="grid grid-cols-1 lg:grid-cols-2">
    <div class="aspect-w-16 aspect-h-9">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/c_j6Nt-iwcQ?si=Ek15M3ZJOUuNOsgR" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  </div>
</template>

<style scoped>

</style>