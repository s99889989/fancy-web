<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Text conversion', '字的轉換', '字的转换', '文字の変換', '글자 변환']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-lg dark:text-white">{{ t(['Convert the content.', '對內容做變換。', '对内容做变换。', '内容を変換します。', '내용을 변환합니다.']) }}</p>


  <p class="text-lg dark:text-white pt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Actions', '動作', '动作', 'アクション', '액션']) }}</p>

        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>

      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Function</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['The conversion function to use.', '要使用的轉換功能。', '要使用的转换功能。', '使用する変換機能。', '사용할 변환 기능.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">message</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['The content to convert.', '要轉換的內容。', '要转换的内容。', '変換する内容。', '변환할 내용.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base"></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-lg dark:text-white pt-10">{{ t(['Functions', '功能', '功能', '機能', '기능']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Actions', '動作', '动作', 'アクション', '액션']) }}</p>

        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>

      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Contain</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the content contains the given text, that text is replaced.', '只要包含該內容，就把指定字，轉換成指定內容。', '只要包含该内容，就把指定字，转换成指定内容。', '指定した内容が含まれていれば、その文字を指定した内容に変換します。', '지정한 내용이 포함되어 있으면 그 글자를 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ContainColor</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Same as above, but converts the color codes §0~§9 to §h~§q.', '功能跟上面相同，只是會把顏色代碼的§0~§9轉成§h~§q。', '功能跟上面相同，只是会把颜色代码的§0~§9转成§h~§q。', '上と同じ機能ですが、カラーコードの §0~§9 を §h~§q に変換します。', '위와 같은 기능이지만 색상 코드 §0~§9를 §h~§q로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">StringColor</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Used with the function above to convert §h~§q back to §0~§9.', '這是搭配上面的功能把§h~§q轉成§0~§9。', '这是搭配上面的功能把§h~§q转成§0~§9。', '上の機能と組み合わせて、§h~§q を §0~§9 に戻します。', '위 기능과 함께 §h~§q를 §0~§9로 되돌립니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ContainAll</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the content contains the given text, the whole content is replaced.', '只要包含該內容，就全部內容轉換成指定內容。', '只要包含该内容，就全部内容转换成指定内容。', '指定した内容が含まれていれば、全体を指定した内容に変換します。', '지정한 내용이 포함되어 있으면 전체를 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ExSame</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the whole content is exactly the same, it is replaced.', '整個內容完全相同，就轉換成指定內容。', '整个内容完全相同，就转换成指定内容。', '内容が完全に一致すれば、指定した内容に変換します。', '내용이 완전히 같으면 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ConverHead</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the first character matches, it is replaced.', '只要字首包含指定字，就轉換成指定內容。', '只要字首包含指定字，就转换成指定内容。', '先頭が指定した文字なら、指定した内容に変換します。', '첫 글자가 지정한 글자이면 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ConverUnits</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the ones digit matches, it is replaced.', '只要內容的單位數字，包含指定內容，就轉成指定內容。', '只要内容的单位数字，包含指定内容，就转成指定内容。', '内容の一の位が指定した内容なら、指定した内容に変換します。', '내용의 일의 자리에 지정한 내용이 있으면 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ConverDouble</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['If the tens digit matches, it is replaced.', '只要內容的雙位數字，包含指定內容，就轉成指定內容。', '只要内容的双位数字，包含指定内容，就转成指定内容。', '内容の十の位が指定した内容なら、指定した内容に変換します。', '내용의 십의 자리에 지정한 내용이 있으면 지정한 내용으로 바꿉니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ConverAddRL</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Add text on both sides of each character.', '在每個字的兩邊加上想要加的內容。', '在每个字的两边加上想要加的内容。', '各文字の両側に指定した内容を追加します。', '각 글자의 양쪽에 원하는 내용을 추가합니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-lg dark:text-white pt-16">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-lg dark:text-white">{{ t(['Every a in the content becomes b, and every d becomes c.', '如果內容有包含a就把a轉成b，有包含d就轉成c。', '如果内容有包含a就把a转成b，有包含d就转成c。', '内容に a が含まれていれば b に、d が含まれていれば c に変換します。', '내용에 a가 있으면 b로, d가 있으면 c로 바꿉니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: adidas -> bdicbs', '例如：adidas -> bdicbs', '例如：adidas -> bdicbs', '例: adidas -> bdicbs', '예: adidas -> bdicbs']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_conver_name:
  message:
  - content[%player_name%]
  - Conver[function=Contain;m=a>b,d>c]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['If the content contains a, the whole content becomes c.', '如果內容有包含a，就把內容轉成c。', '如果内容有包含a，就把内容转成c。', '内容に a が含まれていれば、全体を c に変換します。', '내용에 a가 있으면 내용을 c로 바꿉니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: adidas -> c', '例如：adidas -> c', '例如：adidas -> c', '例: adidas -> c', '예: adidas -> c']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_converAll_name:
  message:
  - content[%player_name%]
  - Conver[function=ContainAll;m=a>c]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['If the content is only a, it becomes c.', '如果內容只有a，就把內容轉成c。', '如果内容只有a，就把内容转成c。', '内容が a だけなら c に変換します。', '내용이 a뿐이면 c로 바꿉니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: adidas -> adidas', '例如：adidas -> adidas', '例如：adidas -> adidas', '例: adidas -> adidas', '예: adidas -> adidas']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: a -> c', '例如：a -> c', '例如：a -> c', '例: a -> c', '예: a -> c']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_exSame_name:
  message:
  - content[%player_name%]
  - Conver[function=ExSame;m=a>c]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['If the content starts with a, that a becomes c.', '如果內容的字首是a，就把a轉成c。', '如果内容的字首是a，就把a转成c。', '内容の先頭が a なら、その a を c に変換します。', '내용의 첫 글자가 a이면 그 a를 c로 바꿉니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: adidas -> cdidas', '例如：adidas -> cdidas', '例如：adidas -> cdidas', '例: adidas -> cdidas', '예: adidas -> cdidas']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_converHead_name:
  message:
  - content[%player_name%]
  - Conver[function=ConverHead;m=a>c]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['Converts a or b in the ones place, not counting the first character.', '如果內容的單位數包含a或b就轉換，不包含字首。', '如果内容的单位数包含a或b就转换，不包含字首。', '一の位の文字が a または b なら変換します。先頭の文字は含みません。', '일의 자리에 a나 b가 있으면 변환하며, 첫 글자는 제외합니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: adidas -> adidcs', '例如：adidas -> adidcs', '例如：adidas -> adidcs', '例: adidas -> adidcs', '예: adidas -> adidcs']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_converUnits_name:
  message:
  - content[%player_name%]
  - Conver[function=ConverHead;m=a>c,m=b>d]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['Converts a or b in the tens place, not counting the first character.', '如果內容的雙位數包含a或b就轉換，不包含字首。', '如果内容的双位数包含a或b就转换，不包含字首。', '十の位の文字が a または b なら変換します。先頭の文字は含みません。', '십의 자리에 a나 b가 있으면 변환하며, 첫 글자는 제외합니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: playerwalk -> playerwclk', '例如：playerwalk -> playerwclk', '例如：playerwalk -> playerwclk', '例: playerwalk -> playerwclk', '예: playerwalk -> playerwclk']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_converDouble_name:
  message:
  - content[%player_name%]
  - Conver[function=ConverDouble;m=a>c,m=b>d]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['Add text to the left and right of each character. (Left is for narrow characters, right is for wide ones such as Chinese)', '在每個字的左右邊加上字。(左邊為小字體，右邊為比較大的字體(中文等字體))', '在每个字的左右边加上字。(左边为小字体，右边为比较大的字体(中文等字体))', '各文字の左右に文字を追加します。(左は小さい文字用、右は中国語などの大きい文字用)', '각 글자의 좌우에 글자를 추가합니다. (왼쪽은 작은 글꼴, 오른쪽은 중국어 같은 큰 글꼴용)']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['Example: 你知道adidas是什麼 -> x你kx知kx道kyazydzyizydzyazyszx是kx什kx麼k', '例如：你知道adidas是什麼 -> x你kx知kx道kyazydzyizydzyazyszx是kx什kx麼k', '例如：你知道adidas是什麽 -> x你kx知kx道kyazydzyizydzyazyszx是kx什kx麽k', '例: 你知道adidas是什麼 -> x你kx知kx道kyazydzyizydzyazyszx是kx什kx麼k', '예: 你知道adidas是什麼 -> x你kx知kx道kyazydzyizydzyazyszx是kx什kx麼k']) }}</p>
  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_converAddRL_name:
  message:
  - content[%player_name%]
  - Conver[function=ConverAddRL;m=y>z,x>k]</code>
  </pre>
  <br/><br/><br/>
</template>

<style scoped>

</style>