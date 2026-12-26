<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Remove the heart particles shown when attacking.', '去除攻擊會顯示的愛心效果。', '去除攻击会显示的爱心效果。', '攻撃時に出るハートのエフェクトを消します。', '공격할 때 나오는 하트 효과를 제거합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=Particle-Remove] ~onJoin</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_10" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction10</span>
  </a>
</template>

<style scoped>

</style>