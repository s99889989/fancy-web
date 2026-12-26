<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">GUI</p>
  <p class="text-2xl dark:text-white">{{ t(['Function: GUI', '功能：介面', '功能：界面', '機能: GUI', '기능: GUI']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['The main GUI settings. Put your buttons, text and other components on the GUI.', '主要介面設定，把設定好的按鈕或文字等組件放至GUI顯示出來。', '主要界面设置，把设置好的按钮或文字等组件放至GUI显示出来。', 'GUI のメイン設定です。設定したボタンやテキストなどのコンポーネントを GUI に配置して表示します。', '주요 GUI 설정입니다. 설정한 버튼이나 텍스트 등의 구성 요소를 GUI에 놓아 표시합니다.']) }}</p>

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
          <p class="text-base dark:text-white">Command</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The command name used to open it.', '要打開的指令名稱。', '要打开的指令名称。', '開くためのコマンド名。', '열 때 쓰는 명령어 이름.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['If set to exp, open this GUI with /fgui modgui exp.', '如果設為exp，就必須使用/fgui modgui exp來打開此GUI。', '如果设为exp，就必须使用/fgui modgui exp来打开此GUI。', 'exp に設定した場合、/fgui modgui exp でこの GUI を開きます。', 'exp로 설정하면 /fgui modgui exp로 이 GUI를 엽니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Permission</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The permission needed.', '需要的權限。', '需要的权限。', '必要な権限。', '필요한 권한.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['If set to exp, players need the fancygui.exp permission to open this GUI.', '如果設為exp，就必須要有fancygui.exp權限才能打開此GUI。', '如果设为exp，就必须要有fancygui.exp权限才能打开此GUI。', 'exp に設定した場合、この GUI を開くには fancygui.exp 権限が必要です。', 'exp로 설정하면 fancygui.exp 권한이 있어야 이 GUI를 열 수 있습니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Image</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The image used by the GUI.', 'GUI要使用的圖片。', 'GUI要使用的图片。', 'GUI に使用する画像。', 'GUI에 사용할 이미지.']) }}</p>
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
          <p class="text-base dark:text-white">{{ t(['Width of the GUI. 0 uses the image width.', 'GUI的寬度，設0為根據圖片寬度。', 'GUI的宽度，设0为根据图片宽度。', 'GUI の幅。0 は画像の幅に合わせます。', 'GUI 너비. 0은 이미지 너비를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Height</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height of the GUI. 0 uses the image height.', 'GUI的高度，設0為根據圖片高度。', 'GUI的高度，设0为根据图片高度。', 'GUI の高さ。0 は画像の高さに合わせます。', 'GUI 높이. 0은 이미지 높이를 따릅니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Position</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Alignment on the screen.', '對齊螢幕位置。', '对齐屏幕位置。', '画面上の配置位置。', '화면 정렬 위치.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['1 top left, 2 top center, 3 top right, 4 left, 5 center, 6 right, 7 bottom left, 8 bottom center, 9 bottom right.', '1為靠左上、2為靠中上、3為靠右上、4為靠左、5為至中、6為靠右、7為靠左下、8為靠中下、9為靠右下。', '1为靠左上、2为靠中上、3为靠右上、4为靠左、5为至中、6为靠右、7为靠左下、8为靠中下、9为靠右下。', '1 は左上、2 は中央上、3 は右上、4 は左、5 は中央、6 は右、7 は左下、8 は中央下、9 は右下。', '1은 왼쪽 위, 2는 가운데 위, 3은 오른쪽 위, 4는 왼쪽, 5는 가운데, 6은 오른쪽, 7은 왼쪽 아래, 8은 가운데 아래, 9는 오른쪽 아래입니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">X</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['X offset of the GUI', 'GUI的X偏移', 'GUI的X偏移', 'GUI の X オフセット', 'GUI의 X 오프셋']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Y</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Y offset of the GUI', 'GUI的Y偏移', 'GUI的Y偏移', 'GUI の Y オフセット', 'GUI의 Y 오프셋']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Object</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Components to add. The name is the object\'s file name, a dot, and the name you gave it.', '要放入的組件，名稱為物件的文件名稱加上.再加上命名。', '要放入的组件，名称为对象的文件名称加上.再加上命名。', '追加するコンポーネント。名前は「オブジェクトのファイル名.付けた名前」です。', '넣을 구성 요소. 이름은 객체의 파일 이름에 .과 지정한 이름을 붙인 것입니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['For example, ExampleObject.ButtonExample', '例如ExampleObject.ButtonExample', '例如ExampleObject.ButtonExample', '例: ExampleObject.ButtonExample', '예: ExampleObject.ButtonExample']) }}</p>
          <p class="text-base dark:text-white"></p>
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
    <code class="dark:text-white">Command: 'exp'

Permission: 'exp'

Gui:
  Image: 'https://i.imgur.com/Rf9Tizv.png'
  Width: 0
  Height: 0
  Position: 5
  X: 0
  Y: 0

ObjectList:
  Close:
    Object: 'ExampleObject.ButtonExample'
    Position: 3
    X: 0
    Y: 0
  2:
    Object: 'ExampleObject.TextFieldExample'
    Position: 4
    X: 0
    Y: 0
  3:
    Object: 'ExampleObject.TextFieldExample'
    Position: 4
    X: 0
    Y: 20
  10:
    Object: 'ExampleObject.TextFieldExample'
    Position: 4
    X: 0
    Y: 40
  He:
    Object: 'Hub.GreanBar'
    Position: 7
    X: 0
    Y: 0
  Im:
    Object: 'ExampleObject.ImageExample'
    Position: 6
    X: 0
    Y: 0
  Ip:
    Object: 'ExampleObject.TextExample'
    Position: 6
    X: 0
    Y: 0</code>
  </pre>
</template>

<style scoped>

</style>