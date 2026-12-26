<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">EquipmentStats</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['EquipmentStats', '裝備統計EquipmentStats', '装备统计EquipmentStats', '装備ステータス', '장비 능력치']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Read values from the lore on equipment.', '依照裝備上的Lore來讀取需要的值。', '依照装备上的Lore来读取需要的值。', '装備の Lore から必要な値を読み取ります。', '장비의 Lore에서 필요한 값을 읽습니다.']) }}</p>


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
          <p class="text-base dark:text-white">{{ t(['The name of the attribute', '該屬性的名稱', '该属性的名称', '属性の名前', '속성 이름']) }}</p>
          <p class="text-base dark:text-white"></p>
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
          <p class="text-base dark:text-white">{{ t(['The default value of the attribute', '該屬性的預設值', '该属性的默认值', '属性のデフォルト値', '속성의 기본값']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">lore</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The lore name to read. The color codes must match too.', '要讀取的Lore名稱，顏色代碼也必須相同。', '要读取的Lore名称，颜色代码也必须相同。', '読み取る Lore の名前。カラーコードも一致している必要があります。', '읽을 Lore 이름. 색상 코드도 같아야 합니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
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
    <code class="dark:text-white">#Must be the same as the file name.
Stats_Equipment:
#If equipped with'§7 Attack attribute : Fire%'.
  #Value is read: The value on the right is preset to blank and %, so the value becomes'fire'.
  Eq_Attribute_Attack:
#If the Lore preset value of the item is not read, if the item is not set, the preset value is 0.
    base: 'none'
#This will judge: the value on the left, because there is a space, so add a space, the color code must also be the same.
    lore: '§7 Attack attribute '
  Eq_Luk:
    lore: §7Luk</code>
  </pre>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#必須跟文件名稱相同。
Stats_Equipment:
  #如果裝備有 '§7攻擊屬性 : 火%'。
  #值為讀取 : 右邊的值，預設去空白和%，所以值就變成'火'。
  Eq_Attribute_Attack:
    #如果沒讀取到該項Lore的預設值，如果沒設定該項，預設就為0。
    base: '無'
    #此會判斷 : 左邊的值，因為有空格，所以加空格，顏色代碼也必須相同。
    lore: '§7攻擊屬性 '
  Eq_Luk:
    lore: §7幸運</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Example of getting the value.', '獲取值的範例。', '获取值的示例。', '値を取得する例。', '값을 가져오는 예시.']) }}</p>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#名稱看個人，但不要重複(比對是整個Character資料夾內的文件)
#重複就會以最後讀取到的為主。
#The name depends on the individual, but don’t repeat it (the comparison is the file in the entire Character folder)
#Repeat will be based on the last read.
self_Eq_Attribute_Attack:
  message:
  #&lt;cd_eqm_stats_為獲取個人的裝備屬性
        #Eq_Attribute_Attack就是該項屬性的名稱
        - CCharacter[&lt;cd_eqm_stats_Eq_Attribute_Attack>]

self_LLLLUUUUUKKKKK:
  message:
  - CCharacter[&lt;cd_eqm_stats_Eq_Luk>]</code>
  </pre>

  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_5.png" alt="">
</template>

<style scoped>

</style>