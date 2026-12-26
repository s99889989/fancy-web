<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl text-red-500">{{ t(['Not currently available', '目前不能使用', '目前不能使用', '現在は使用できません', '현재 사용할 수 없습니다']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Open a GUI and do things in it.', '打開GUI並做一些操作。', '打开GUI并做一些操作。', 'GUI を開いて操作します。', 'GUI를 열고 작업을 수행합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Open a GUI with a command.', '用指令觸發，打開GUI。', '用指令触发，打开GUI。', 'コマンドで GUI を開きます。', '명령어로 GUI를 엽니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=OpenExpGui] ~onCommand</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_12" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction12</span>
  </a>
</template>

<style scoped>

</style>