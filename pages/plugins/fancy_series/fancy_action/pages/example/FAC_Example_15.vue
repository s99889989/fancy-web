<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl text-red-500">{{ t(['Not currently available', '目前不能使用', '目前不能使用', '現在は使用できません', '현재 사용할 수 없습니다']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show chat messages on Discord.', '說話訊息在Discord顯示。', '说话消息在Discord显示。', 'チャットを Discord に表示します。', '채팅 메시지를 Discord에 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=ChatDiscord] ~onChat</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_15" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction15</span>
  </a>
</template>

<style scoped>

</style>