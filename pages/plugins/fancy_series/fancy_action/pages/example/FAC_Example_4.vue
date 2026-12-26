<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Flash red when health is below a set value.', '血量低於設定值就顯示紅色閃爍。', '血量低于设置值就显示红色闪烁。', '体力が設定値を下回ると赤く点滅します。', '체력이 설정값보다 낮으면 빨갛게 깜박입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This task has no time limit, so it must be stopped when the player leaves.', '因為使用無限時間任務，必須在離開時關閉。', '因为使用无限时间任务，必须在离开时关闭。', '時間無制限のタスクなので、ログアウト時に停止する必要があります。', '시간 제한이 없는 작업이므로 나갈 때 꺼야 합니다.']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=TitleHealthDisplay;mark=&title_self_name&TitleHealthDisplay] ~onJoin
- Action[mark=&title_self_name&amp;TitleHealthDisplay;stop=true] ~onQuit</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_4" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction4</span>
  </a>
</template>

<style scoped>

</style>