<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Filters', '過濾', '过滤', 'フィルター', '필터']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <p class="text-2xl dark:text-white">{{ t(['Select only the targets you need.', '過濾選擇需要的目標。', '过滤选择需要的目标。', '必要なターゲットだけを選びます。', '필요한 대상만 골라 선택합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The configuration file is CustomDisplay/Character/System/TargetFilters.yml.', '設定檔位置在CustomDisplay/Character/System/TargetFilters.yml。', '配置文件位置在CustomDisplay/Character/System/TargetFilters.yml。', '設定ファイルは CustomDisplay/Character/System/TargetFilters.yml にあります。', '설정 파일 위치는 CustomDisplay/Character/System/TargetFilters.yml입니다.']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Filter type', '過濾類型', '过滤类型', 'フィルターの種類', '필터 종류']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Types', '類型', '类型', '種類', '종류']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['File location', '檔案位置', '文件位置', 'ファイルの場所', '파일 위치']) }}</p>
        </th>

      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">EntityTypeList</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Entity type.', '生物類型。', '生物类型。', 'エンティティの種類。', '엔티티 종류.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">CustomDisplay/Character/System/EntityTypeList.yml</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">MythicTypeList</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['The MythicMobs name.', 'MythicMobs名稱。', 'MythicMobs名称。', 'MythicMobs の名前。', 'MythicMobs 이름.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">CustomDisplay/Character/System/MythicTypeList.yml</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">MythicFactions</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['MythicMobs faction.', 'MythicMobs派系。', 'MythicMobs派系。', 'MythicMobs の派閥。', 'MythicMobs 진영.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base"></p>
        </td>

      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Functions', '功能', '功能', '機能', '기능']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Function', '功能名稱', '功能名称', '機能名', '기능 이름']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Add</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Only select targets of that type.', '只選擇該類型目標。', '只选择该类型目标。', 'その種類のターゲットだけを選びます。', '해당 종류의 대상만 선택합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Remove</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Do not select targets of that type.', '不選擇該類型目標。', '不选择该类型目标。', 'その種類のターゲットを除外します。', '해당 종류의 대상을 선택하지 않습니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Filt1:
  TargetFilters:
  - Add=EntityTypeList=Monster
  - Remove=Factions=新生
  - Remove=Factions=Undead
  - Add=MythicTypeList=MMTest</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Test2:
  TargetFilters:
  - Add=EntityTypeList=Animal</code>
  </pre>

</template>

<style scoped>

</style>