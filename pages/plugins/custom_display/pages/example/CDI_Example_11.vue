<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show particles when attacking.', '攻擊顯示粒子特效。', '攻击显示粒子特效。', '攻撃時にパーティクルを表示します。', '공격할 때 파티클을 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=Particle-REDSTONE] ~onAttack</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Particle-REDSTONE:
  Action:
  - Particle[particle=REDSTONE;color=62DACA;extra=1;count=100;LocOff=5|5|1] @LocTarget{LA=0|1|0}</code>
  </pre>


</template>

<style scoped>

</style>