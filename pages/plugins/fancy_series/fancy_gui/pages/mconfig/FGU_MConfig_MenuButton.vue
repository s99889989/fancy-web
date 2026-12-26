<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">MenuButton</p>
  <p class="text-2xl dark:text-white">{{ t(['Function: MenuButton', '功能：選單按鈕', '功能：菜单按钮', '機能: メニューボタン', '기능: 메뉴 버튼']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Click to expand several options.', '點擊可展開多個顯示選項', '点击可展开多个显示选项', 'クリックすると複数の項目が展開されます', '클릭하면 여러 항목이 펼쳐집니다']) }}</p>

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
          <p class="text-base dark:text-white">DisplayFont</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The text shown on the button.', '按鈕顯示的文字。', '按钮显示的文字。', 'ボタンに表示する文字。', '버튼에 표시할 글자.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">FontSize</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Size of the text.', '顯示的文字大小。', '显示的文字大小。', '表示する文字のサイズ。', '표시할 글자 크기.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OnImage</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Texture shown when clicked.', '點擊下去顯示的材質。', '点击下去显示的材质。', 'クリックしたときのテクスチャ。', '클릭했을 때의 텍스처.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OnWidth</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Width of the clicked texture.', '點擊下去材質的寬。', '点击下去材质的宽。', 'クリックしたときのテクスチャの幅。', '클릭했을 때의 텍스처 너비.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OnHeight</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the clicked texture.', '點擊下去材質的高。', '点击下去材质的高。', 'クリックしたときのテクスチャの高さ。', '클릭했을 때의 텍스처 높이.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OffImage</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Texture before a click.', '尚未點擊時的材質。', '尚未点击时的材质。', 'クリック前のテクスチャ。', '클릭하기 전의 텍스처.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OffWidth</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Width of the texture before a click.', '尚未點擊材質的寬。', '尚未点击材质的宽。', 'クリック前のテクスチャの幅。', '클릭하기 전의 텍스처 너비.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OffHeight</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the texture before a click.', '尚未點擊材質的高。', '尚未点击材质的高。', 'クリック前のテクスチャの高さ。', '클릭하기 전의 텍스처 높이.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ObjectList</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Objects shown when clicked.', '點擊下去要顯示的物件。', '点击下去要显示的对象。', 'クリックしたときに表示するオブジェクト。', '클릭했을 때 표시할 객체.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-4xl text-red-500">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">MenuButtonExample:
  Type: MenuButton
  DisplayFont: '按鈕!!'
  FontSize: 1
  OnImage: 'fancyclient/textures/gui/button/button_on.png'
  OnWidth: -1
  OnHeight: -1
  OffImage: 'fancyclient/textures/gui/button/button_off.png'
  OffWidth: -1
  OffHeight: -1
  ObjectList:
    Close:
      Object: 'ExampleObject.ButtonExample'
      Position: 1
      X: 320
      Y: 30
    Image:
      Object: 'ExampleObject.ImageExample'
      Position: 1
      X: 320
      Y: 50
    Close2:
      Object: 'ExampleObject.ButtonExample'
      Position: 1
      X: 320
      Y: 70
    Text:
      Object: 'ExampleObject.TextExample'
      Position: 1
      X: 320
      Y: 90</code>
  </pre>

</template>

<style scoped>

</style>