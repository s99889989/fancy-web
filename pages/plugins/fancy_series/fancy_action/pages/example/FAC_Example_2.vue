<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show your health and mana in the ActionBar.', '在ActionBar顯示個人血量和魔量。', '在ActionBar显示个人血量和魔量。', 'ActionBar に自分の体力とマナを表示します。', 'ActionBar에 자신의 체력과 마나를 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Turn on when logging in and off when logging out.', '在登入時開啟，在登出後關閉。', '在登录时开启，在登出后关闭。', 'ログイン時に開始し、ログアウト時に停止します。', '접속할 때 켜고 접속을 종료할 때 끕니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Press F to turn it off, and press F again to turn it on.', '在按下F鍵時關閉，再按下F鍵時開啟。', '在按下F键时关闭，再按下F键时开启。', 'F キーを押すとオフになり、もう一度押すとオンになります。', 'F 키를 누르면 꺼지고, 다시 누르면 켜집니다.']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=ActionBarDisplay;mark=&acb_self_name&ActionBarDisplay] ~onJoin
- Action[a=ActionBarDisplay;mark=&acb_self_name&ActionBarDisplay] ~onKeyFOFF
- Action[mark=&acb_self_name&amp;ActionBarDisplay;stop=true] ~onKeyFON
- Action[mark=&acb_self_name&amp;ActionBarDisplay;stop=true] ~onQuit
- Action[a=ActionBarDisplayFalse] ~onKeyFON</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_2" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction2</span>
  </a>
</template>

<style scoped>

</style>