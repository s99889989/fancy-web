<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">CustomValue</p>
  <p class="text-2xl text-red-500">{{ t(['Action: CustomValue', '動作: 自訂值', '动作: 自定义值', 'アクション: カスタム値', '액션: 사용자 지정 값']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Add a custom value to the target.', '對目標增加自訂值。', '对目标增加自定义值。', '対象にカスタム値を追加します。', '대상에게 사용자 지정 값을 추가합니다.']) }}</p>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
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
          <p class="text-base dark:text-white">Key</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">k</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Keyword.', '關鍵字。', '关键字。', 'キーワード。', '키워드.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Label</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">l</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Label.', '標籤。', '标签。', 'ラベル。', '라벨.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">core</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Value</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">v</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The value to add.', '增加的值。', '增加的值。', '増やす値。', '추가할 값.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>


      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">CustomValueTest:
  Action:
  - CustomValue[Key=attack;label=test;v=100]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>