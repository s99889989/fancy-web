<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show health and other information above a mob\'s head.', '在生物頭上顯示血量等資訊。', '在生物头上显示血量等信息。', 'モブの頭上に体力などの情報を表示します。', '몹의 머리 위에 체력 등의 정보를 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Only one should be shown, so it needs a mark. Without it, several appear.', '因為只需要顯示一個，所以必須用mark標記，不然會出現好幾個。', '因为只需要显示一个，所以必须用mark标记，不然会出现好几个。', '1 つだけ表示したいので、mark でラベルを付ける必要があります。付けないと複数表示されます。', '하나만 표시해야 하므로 mark로 표시해야 합니다. 그렇지 않으면 여러 개가 나타납니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white"></code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_9" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction9</span>
  </a>
</template>

<style scoped>

</style>