<script setup lang="ts">
// 初始主題由 nuxt.config.ts 的 head script 套用，避免載入時閃白
const { t } = useLang()
const toggle = () => {
  const dark = document.documentElement.classList.toggle('dark')
  localStorage.setItem('dark_mode', String(dark))
}
</script>

<template>
  <button type="button" class="icon-btn" :aria-label="t(['Toggle dark mode', '切換深色模式', '切换深色模式', 'ダークモードの切り替え', '다크 모드 전환'])" @click="toggle">
    <svg class="dark:hidden" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
    <svg class="hidden dark:block" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  </button>
</template>
