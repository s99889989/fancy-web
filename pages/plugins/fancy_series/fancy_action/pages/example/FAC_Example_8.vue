<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show an emoji above the head with a command.', '使用指令觸發，在頭上顯示表情符號。', '使用指令触发，在头上显示表情符号。', 'コマンドで頭上に絵文字を表示します。', '명령어로 머리 위에 이모티콘을 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Run the action when the command is entered', '當輸入指令時執行該動作', '当输入指令时执行该动作', 'コマンドを入力したときにアクションを実行します', '명령어를 입력하면 액션을 실행합니다']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=EmojiHelpHD] ~onCommand</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_8" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction8</span>
  </a>
</template>

<style scoped>

</style>