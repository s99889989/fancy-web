<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Level', '等級', '等级', 'レベル', '레벨']) }}</p>
  <p class="text-3xl text-red-500 mt-5">{{ t(['Level', '等級', '等级', 'レベル', '레벨']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Level and experience settings.', '等級和經驗的設定。', '等级和经验的设置。', 'レベルと経験値の設定です。', '레벨과 경험치 설정입니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_6.png" alt="">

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
          <p class="text-base dark:text-white">level</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The left side of the example. Numbers cannot be skipped, such as going from 10 to 12.', '範例的左邊，不能中斷，例如10下一個12。', '示例的左边，不能中断，例如10下一个12。', '例の左側。10 の次が 12 のように番号を飛ばすことはできません。', '예시의 왼쪽. 10 다음에 12처럼 번호를 건너뛸 수 없습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">exp</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The right side of the example.', '範例的右邊。', '示例的右边。', '例の右側。', '예시의 오른쪽.']) }}</p>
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
    <code class="dark:text-white">Exp-Amount:
  1: 100
  2: 200
  3: 300
  4: 400
  5: 500
  6: 600
  7: 700
  8: 800
  9: 900
  10: 1000
  11: 1100
  12: 1200
  13: 1300
  14: 1400
  15: 1500
  16: 1600
  17: 1700
  18: 1800
  19: 1900
  20: 2000
  21: 2100
  22: 2200
  23: 2300
  24: 2400
  25: 2500
  26: 2600
  27: 2700
  28: 2800
  29: 2900
  30: 3000
  31: 3100
  32: 3200
  33: 3300
  34: 3400
  35: 3500
  36: 3600
  37: 3700
  38: 3800
  39: 3900
  40: 4000
  41: 4100
  42: 4200
  43: 4300
  44: 4400
  45: 4500
  46: 4600
  47: 4700
  48: 4800
  49: 4900
  50: 5000</code>
  </pre>

</template>

<style scoped>

</style>