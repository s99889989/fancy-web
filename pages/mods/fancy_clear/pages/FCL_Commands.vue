<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/fancyclear reload</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Reload the settings.', '重新讀取設置。', '重新读取设置。', '設定を再読み込みします。', '설정을 다시 불러옵니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/fancyclear kill</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Remove entities according to the settings.', '根據設置，刪除實體。', '根据设置，删除实体。', '設定に従ってエンティティを削除します。', '설정에 따라 엔티티를 제거합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/fancyclear look mob</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['List the current mobs and save the result to mob-list.json.', '查看當前存在的生物，並將信息保存在mob-list.json中。', '查看当前存在的生物，并将信息保存在mob-list.json中。', '現在存在するモブを確認し、結果を mob-list.json に保存します。', '현재 존재하는 몹을 확인하고 결과를 mob-list.json에 저장합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/fancyclear look item</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['List the current items and save the result to item-list.json.', '檢查當前存在的項目並將消息保存在 item-list.json 中。', '检查当前存在的项目并将消息保存在 item-list.json 中。', '現在存在するアイテムを確認し、結果を item-list.json に保存します。', '현재 존재하는 아이템을 확인하고 결과를 item-list.json에 저장합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/fancyclear look pet</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['List the current pets and save the result to pet-list.json.', '檢查現有寵物並將消息保存在 pet-list.json 中。', '检查现有宠物并将消息保存在 pet-list.json 中。', '現在存在するペットを確認し、結果を pet-list.json に保存します。', '현재 존재하는 펫을 확인하고 결과를 pet-list.json에 저장합니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>