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
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">gui_text_field_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The value from the TextField.', 'TextField獲取到的值。', 'TextField获取到的值。', 'TextField から取得した値。', 'TextField에서 가져온 값.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">&lt;fc_self_text_field_2.ExampleObject.TextFieldExample></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>