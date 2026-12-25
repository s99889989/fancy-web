<script setup lang="ts">
const pages = import.meta.glob('./pages/**/*.vue', { import: 'default' }) as Record<string, () => Promise<any>>
</script>

<template>
  <DocsShell product="custom_display" :pages="pages" />
</template>
