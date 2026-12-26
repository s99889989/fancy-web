<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show the opponent\'s health or information in a BossBar.', '用BossBar顯示對方血量或資訊。', '用BossBar显示对方血量或信息。', 'BossBar に相手の体力や情報を表示します。', 'BossBar에 상대의 체력이나 정보를 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=BoosBarDisplay;mark=&bsb_self_name&BoosBarDisplay] ~onAttack</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_3" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction3</span>
  </a>
</template>

<style scoped>

</style>