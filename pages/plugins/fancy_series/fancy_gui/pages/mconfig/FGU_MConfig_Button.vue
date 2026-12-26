<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">Button</p>
  <p class="text-2xl dark:text-white">{{ t(['Function: Button', '功能：按鈕', '功能：按钮', '機能: ボタン', '기능: 버튼']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Click to run FancyCore actions.', '點擊可以執行FancyCore的動作。', '点击可以执行FancyCore的动作。', 'クリックすると FancyCore のアクションを実行できます。', '클릭하면 FancyCore 액션을 실행할 수 있습니다.']) }}</p>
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
          <p class="text-base dark:text-white">DisplayName</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The name shown on the button.', '按鈕顯示的名稱。', '按钮显示的名称。', 'ボタンに表示する名前。', '버튼에 표시할 이름.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ImageOn</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Texture shown when the mouse is over the button.', '滑鼠移到按鈕上顯示的材質。', '鼠标移到按钮上显示的材质。', 'マウスを重ねたときのテクスチャ。', '마우스를 올렸을 때의 텍스처.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ImageOff</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Normal texture of the button.', '平時按鈕的材質。', '平时按钮的材质。', '通常時のボタンのテクスチャ。', '평소 버튼의 텍스처.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">WidthOn</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Width of the mouse-over texture. 0 uses the image width.', '滑鼠移到按鈕上顯示的材質寬度，0為依據圖片本身寬度。', '鼠标移到按钮上显示的材质宽度，0为依据图片本身宽度。', 'マウスを重ねたときのテクスチャの幅。0 は画像の幅に合わせます。', '마우스를 올렸을 때의 텍스처 너비. 0은 이미지 너비를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HeightOn</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the mouse-over texture. 0 uses the image height.', '滑鼠移到按鈕上顯示的材質高度，0為依據圖片本身高度。', '鼠标移到按钮上显示的材质高度，0为依据图片本身高度。', 'マウスを重ねたときのテクスチャの高さ。0 は画像の高さに合わせます。', '마우스를 올렸을 때의 텍스처 높이. 0은 이미지 높이를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">WidthOff</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Width of the normal texture. 0 uses the image width.', '平時按鈕的材質的寬度，0為依據圖片本身寬度。', '平时按钮的材质的宽度，0为依据图片本身宽度。', '通常時のテクスチャの幅。0 は画像の幅に合わせます。', '평소 텍스처 너비. 0은 이미지 너비를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HeightOff</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the normal texture. 0 uses the image height.', '平時按鈕的材質高度，0為依據圖片本身高度。', '平时按钮的材质高度，0为依据图片本身高度。', '通常時のテクスチャの高さ。0 は画像の高さに合わせます。', '평소 텍스처 높이. 0은 이미지 높이를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Close</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to close the GUI after a click.', '點擊後是否關閉GUI。', '点击后是否关闭GUI。', 'クリック後に GUI を閉じるかどうか。', '클릭 후 GUI를 닫을지 여부.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ToMenu</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The GUI to open after a click.', '點擊後要開啟的GUI。', '点击后要开启的GUI。', 'クリック後に開く GUI。', '클릭 후 열 GUI.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Action</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run after a click.', '點擊後要執行的動作。', '点击后要执行的动作。', 'クリック後に実行するアクション。', '클릭 후 실행할 액션.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-4xl text-red-500">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ButtonExample:
  Type: Button
  DisplayName: '§e關閉視窗'
  ImageOn: 'https://i.imgur.com/VmfhCq2.png'
  ImageOff: 'https://i.imgur.com/9q8FpAt.png'
  WidthOn: 0
  HeightOn: 0
  WidthOff: 0
  HeightOff: 0
  Close: false
  ToMenu: ''
  Action:
    Left:
    - 'Action[a=CloseGui]'</code>
  </pre>
</template>

<style scoped>

</style>