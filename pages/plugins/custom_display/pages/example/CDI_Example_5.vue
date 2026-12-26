<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show a red blood effect on the screen when attacked.', '被攻擊時在畫面上顯示紅色血效果。', '被攻击时在画面上显示红色血效果。', '攻撃を受けたとき、画面に赤い血のエフェクトを表示します。', '공격받을 때 화면에 붉은 피 효과를 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=TitleDisplayAttacked] ~onDamaged</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">TitleDisplayAttacked:
  Action:
  - Title[title=§4;subtitle=§4䁿;fadeIn=1;duration=10;fadeOut=8]</code>
  </pre>



</template>

<style scoped>

</style>