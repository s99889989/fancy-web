<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Videos', '影片', '视频', '動画', '동영상']) }}</p>
  <div class="grid grid-cols-1 lg:grid-cols-2">
    <div class="aspect-w-16 aspect-h-9 m-10">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/18vF--hCtMY?si=8CYBylI5PYOArE9H" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="aspect-w-16 aspect-h-9 m-10">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/jkp7YXCV1PY?si=A-3fP2VN01nwwly6" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="aspect-w-16 aspect-h-9 m-10">
      <iframe loading="lazy" title="YouTube" src="https://www.youtube.com/embed/g61HHov6jn0?si=TTQVLhZI60HDegrW" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
  </div>
</template>

<style scoped>

</style>