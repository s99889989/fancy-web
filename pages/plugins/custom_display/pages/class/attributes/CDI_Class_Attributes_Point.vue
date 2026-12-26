<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Point</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Point attributes', '點數屬性', '点数属性', 'ポイントステータス', '포인트 능력치']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This attribute is only for statistics and does nothing by itself.', '此屬性只用來統計使用，沒有實際功能。', '此属性只用来统计使用，没有实际功能。', 'このステータスは統計用で、実際の機能はありません。', '이 능력치는 통계용이며 실제 기능은 없습니다.']) }}</p>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_3.png" alt="">

  <p class="text-3xl text-red-500 mt-10">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Name</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Point name.', '點數名稱。', '点数名称。', 'ポイント名。', '포인트 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">base</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Base value. (Numbers only)', '基礎值。(內容只能放數字)', '基础值。(内容只能放数字)', '基本値。(数字のみ)', '기본값. (숫자만 가능)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#必須跟文件名稱相同。
#Must be the same as the file name.
Point_Novice:
#Name
  Str:
#base
    base: 1
  Agi:
    base: 1
  Vit:
    base: 1
  Int:
    base: 1
  Dex:
    base: 1
  Luk:
    base: 1</code>
  </pre>

</template>

<style scoped>

</style>