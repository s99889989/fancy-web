<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">TextField</p>
  <p class="text-2xl dark:text-white">{{ t(['Function: TextField', '功能：文字輸入框', '功能：文字输入框', '機能: テキスト入力欄', '기능: 텍스트 입력란']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Turns the input into a variable.', '可以把輸入的內容轉換為變量。', '可以把输入的内容转换为变量。', '入力した内容を変数に変換できます。', '입력한 내용을 변수로 바꿀 수 있습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Note: after typing, click an empty area beside it.', '注意! 輸入完後要點擊旁邊空白位置。', '注意! 输入完后要点击旁边空白位置。', '注意: 入力後は、横の空いている場所をクリックしてください。', '주의! 입력한 뒤 옆의 빈 곳을 클릭해야 합니다.']) }}</p>

  <p class="text-4xl text-red-500">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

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
          <p class="text-base dark:text-white">Image</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The background image to use.', '要使用的底圖。', '要使用的底图。', '使用する背景画像。', '사용할 배경 이미지.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Width</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Width of the background image. 0 uses the image\'s own width.', '底圖的寬度，0為依據圖片本身寬度。', '底图的宽度，0为依据图片本身宽度。', '背景画像の幅。0 は画像本来の幅に合わせます。', '배경 이미지 너비. 0은 이미지 자체 너비를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Height</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the background image. 0 uses the image\'s own height.', '底圖的高度，0為依據圖片本身高度。', '底图的高度，0为依据图片本身高度。', '背景画像の高さ。0 は画像本来の高さに合わせます。', '배경 이미지 높이. 0은 이미지 자체 높이를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-4xl text-red-500">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">TextFieldExample:
  Type: TextField
  Image: 'https://i.imgur.com/wh32c81.png'
  Width: 100
  Height: 20</code>
  </pre>
</template>

<style scoped>

</style>