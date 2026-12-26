<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Placeholders', '佔位符', '占位符', 'プレースホルダー', '플레이스홀더']) }}</p>
  <p class="text-2xl text-red-500">{{ t(['Class', '職業', '职业', 'クラス', '클래스']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_name></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current class name.', '目前職業名稱。', '目前职业名称。', '現在のクラス名。', '현재 클래스 이름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_level_now_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current level.', '目前等級。', '目前等级。', '現在のレベル。', '현재 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_level_max_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum level.', '等級上限。', '等级上限。', 'レベルの上限。', '레벨 상한.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_exp_now_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current experience.', '目前經驗。', '目前经验。', '現在の経験値。', '현재 경험치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_exp_max_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum experience.', '經驗上限。', '经验上限。', '経験値の上限。', '경험치 상한.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_point_now_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Remaining points.', '剩餘點數。', '剩余点数。', '残りのポイント。', '남은 포인트.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_point_max_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Total points.', '點數總量。', '点数总量。', 'ポイントの合計。', '총 포인트.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_attr_now_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current attribute value.', '目前屬性值。', '目前属性值。', '現在のステータス値。', '현재 능력치 값.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_attr_max_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum attribute value.', '屬性上限。', '属性上限。', 'ステータスの上限。', '능력치 상한.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_skill_now_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current skill level.', '技能目前等級。', '技能目前等级。', 'スキルの現在のレベル。', '스킬의 현재 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_skill_max_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum skill level.', '技能最高等級。', '技能最高等级。', 'スキルの最大レベル。', '스킬의 최고 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_skill_use_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Use level of the skill.', '技能使用等級。', '技能使用等级。', 'スキルの使用レベル。', '스킬의 사용 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_skill_bind_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Name of the skill bound to 1~8.', '1~8綁定的技能名稱。', '1~8绑定的技能名称。', '1~8 に割り当てたスキルの名前。', '1~8에 지정한 스킬 이름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white"></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_nowmana></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current mana.', '目前魔量。', '目前魔量。', '現在のマナ。', '현재 마나.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_maxmana></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum mana.', '最高魔量。', '最高魔量。', '最大マナ。', '최대 마나.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <br/>

</template>

<style scoped>

</style>