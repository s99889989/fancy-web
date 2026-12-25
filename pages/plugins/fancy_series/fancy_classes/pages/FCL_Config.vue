<script setup lang="ts">
const files = import.meta.glob('~/data/configs/fancy_classes/**/*.yml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
</script>

<template>
  <ConfigDoc product="fancy_classes" :files="files" />
</template>
