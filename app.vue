<script setup lang="ts">
const { control } = useLang()
const htmlLang: Record<string, string> = { english: 'en', chinese_traditional: 'zh-Hant', chinese_simplified: 'zh-Hans', japanese: 'ja', korean: 'ko' }
useHead({ htmlAttrs: { lang: () => htmlLang[control.data.language] } })
onMounted(() => control.migrateLocalLanguage())
</script>

<template>
  <NuxtLoadingIndicator color="var(--accent)" />
  <NavBar />
  <NuxtPage />
</template>
