<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Math', '數學', '数学', '数学', '수학']) }}</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Math', '數學', '数学', '数学', '수학']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Do math on the content.', '對內容進行數學運算。', '对内容进行数学运算。', '内容に対して数学演算を行います。', '내용에 수학 연산을 수행합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['(Content that is not a number becomes 0)', '(如果內容不是數字，就會轉成0)', '(如果内容不是数字，就会转成0)', '(内容が数字でない場合は 0 になります)', '(내용이 숫자가 아니면 0으로 바뀝니다)']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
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
          <p class="text-base dark:text-white">Function</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">fc</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The math function to use.', '要進行的運算功能。', '要进行的运算功能。', '使用する演算機能。', '수행할 연산 기능.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Message</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The number of digits to limit to.', '用來指定限制的位數。', '用来指定限制的位数。', '制限する桁数を指定します。', '제한할 자릿수를 지정합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">#</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Functions', '功能', '功能', '機能', '기능']) }}</p>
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
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Arithmetic</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Arith</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add, subtract, multiply and divide.', '對數字內容做四則運算。', '对数字内容做四则运算。', '数値の四則演算を行います。', '숫자 내용으로 사칙연산을 합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Accumulate</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Acc</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Sum a range of numbers. (Smaller number on the left, larger on the right)', '對數字內容做累加。(左邊放小的數字，右邊放大的數字)', '对数字内容做累加。(左边放小的数字，右边放大的数字)', '数値を累加します。(左に小さい数、右に大きい数)', '숫자를 누적해 더합니다. (왼쪽에 작은 수, 오른쪽에 큰 수)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Decimal</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Dec</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Limit the number of digits.', '對數字內容做位數限制。', '对数字内容做位数限制。', '数値の桁数を制限します。', '숫자의 자릿수를 제한합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Greater</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If the number is larger than the limit, it becomes the given number. (Plain numbers only)', '對數字大小做限制，大於多少就轉成指定數字。(只能處理純數字)', '对数字大小做限制，大于多少就转成指定数字。(只能处理纯数字)', '数値の上限を決め、それより大きければ指定した数値に変換します。(数字のみ)', '숫자의 상한을 정하고, 이보다 크면 지정한 숫자로 바꿉니다. (순수한 숫자만 처리 가능)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Less</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If the number is smaller than the limit, it becomes the given number. (Plain numbers only)', '對數字大小做限制，小於多少就轉成指定數字。(只能處理純數字)', '对数字大小做限制，小于多少就转成指定数字。(只能处理纯数字)', '数値の下限を決め、それより小さければ指定した数値に変換します。(数字のみ)', '숫자의 하한을 정하고, 이보다 작으면 지정한 숫자로 바꿉니다. (순수한 숫자만 처리 가능)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Format</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Convert the number to k, m, b or t units. (Plain numbers only)', '把數字轉成k、m、b、t單位。(只能處理純數字)', '把数字转成k、m、b、t单位。(只能处理纯数字)', '数値を k、m、b、t 単位に変換します。(数字のみ)', '숫자를 k, m, b, t 단위로 바꿉니다. (순수한 숫자만 처리 가능)']) }}</p>
          <p class="text-base dark:text-white">{{ t(['For example, 1000 becomes 1k and 7800000 becomes 7.8m.', '例如1000變成1k、7800000變成7.8m。', '例如1000变成1k、7800000变成7.8m。', '例: 1000 は 1k、7800000 は 7.8m になります。', '예: 1000은 1k, 7800000은 7.8m이 됩니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Calculate current health on a scale of 10 and drop the decimals.', '算出目前血量的10分比，並去除小數點後面的數。', '算出目前血量的10分比，并去除小数点后面的数。', '現在の体力を 10 段階で計算し、小数点以下を切り捨てます。', '현재 체력을 10단계 비율로 계산하고 소수점 아래를 제거합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_health_10:
  message:
  - content[%player_health%/%player_max_health%*10]
  - math[function=arithmetic]
  - math[function=decimal;message=#]</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Sum the numbers from 1 to the current level.', '算出1加到目前等級的值。', '算出1加到目前等级的值。', '1 から現在のレベルまでの合計を計算します。', '1부터 현재 레벨까지 더한 값을 계산합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_level_add:
  message:
  - content[1,%player_level%]
  - math[function=Acc]</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['If the number is higher than 95, it becomes 94.', '如果數字高於95就轉成94。', '如果数字高于95就转成94。', '数値が 95 より大きければ 94 に変換します。', '숫자가 95보다 크면 94로 바꿉니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">number_greater:
  message:
  - content[98]
  - math[fc=greater;m=95>94]</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['If the number is less than 10, it becomes 10.', '如果數字小於10就轉成10。', '如果数字小于10就转成10。', '数値が 10 より小さければ 10 に変換します。', '숫자가 10보다 작으면 10으로 바꿉니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">number_less:
  message:
  - content[8]
  - math[fc=less;m=10>10]</code>
  </pre>


</template>

<style scoped>

</style>