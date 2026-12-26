<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Remove the heart particles shown when attacking.', '去除攻擊會顯示的愛心效果。', '去除攻击会显示的爱心效果。', '攻撃時に出るハートのエフェクトを消します。', '공격할 때 나오는 하트 효과를 제거합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=Particle-Remove] ~onJoin</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-Remove:
  Action:
  - Particle[Function=remove;particle=DAMAGE_INDICATOR] @Self</code>
  </pre>


</template>

<style scoped>

</style>