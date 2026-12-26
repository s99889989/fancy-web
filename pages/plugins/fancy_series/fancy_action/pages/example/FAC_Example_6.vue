<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show a mob\'s health in its name when you attack it.', '攻擊怪物讓怪物名稱顯示血量。', '攻击怪物让怪物名称显示血量。', 'モブを攻撃すると、モブの名前に体力を表示します。', '몹을 공격하면 몹 이름에 체력을 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=NameDisplayMonster;mark=&nd_self_name&&nd_target_uuid&amp;NameDisplayMonster;nt=true] ~onAttack @Target{Filters=Monster}

- Action[a=NameDisplayAnimal;mark=&nd_self_name&&nd_target_uuid&amp;NameDisplayAnimal;nt=true] ~onAttack @Target{Filters=Animal}</code>
  </pre>
  <a href="/plugins/fancy_series/fancy_core/FancyCoreIndex?page=FCO_Example_6" target="_blank" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
    <span class="ml-3">CoreAction6</span>
  </a>
</template>

<style scoped>

</style>