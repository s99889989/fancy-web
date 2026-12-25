<script setup lang="ts">
const pages = import.meta.glob('./pages/**/*.vue', { import: 'default' }) as Record<string, () => Promise<any>>
</script>

<template>
  <DocsShell product="mod_unreal_core" :pages="pages" />
</template>
