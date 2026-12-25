<script setup lang="ts">
const files = import.meta.glob('~/data/configs/fancy_equipment/**/*.yml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
</script>

<template>
  <ConfigDoc product="fancy_equipment" :files="files" />
</template>
