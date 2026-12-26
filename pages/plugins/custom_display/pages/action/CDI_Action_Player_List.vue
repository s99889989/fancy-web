<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Targets a player', '目標為玩家', '目标为玩家', '対象がプレイヤー', '대상이 플레이어']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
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
        <th @click="customDisplayPages.setPage('CDI_Player_ActionBar')" @keydown.enter="customDisplayPages.setPage('CDI_Player_ActionBar')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ActionBar</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Shown at the bottom of the screen.', '下方欄位顯示。', '下方栏位显示。', '画面下部に表示します。', '화면 아래쪽에 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_BossBar')" @keydown.enter="customDisplayPages.setPage('CDI_Player_BossBar')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">BossBar</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Shown at the top of the screen.', '上方欄位顯示。', '上方栏位显示。', '画面上部に表示します。', '화면 위쪽에 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Command')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Command')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Command</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Run a command.', '執行指令。', '执行指令。', 'コマンドを実行します。', '명령어를 실행합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Exp')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Exp')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Exp</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Give experience.', '給予經驗。', '给予经验。', '経験値を与えます。', '경험치를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Inventory')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Inventory')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Inventory</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Inventory operations.', '對背包的相關操作。', '对背包的相关操作。', 'インベントリ関連の操作。', '인벤토리 관련 작업.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Item')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Item')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Item</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Item operations.', '對物品的相關操作。', '对物品的相关操作。', 'アイテム関連の操作。', '아이템 관련 작업.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Level')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Level')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Level</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Modify the level.', '修改等級。', '修改等级。', 'レベルを変更します。', '레벨을 변경합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Mana')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Mana')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Mana</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Modify the mana.', '修改魔量。', '修改魔量。', 'マナを変更します。', '마나를 변경합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Money')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Money')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Money</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Money related functions.', '錢相關的功能。', '钱相关的功能。', 'お金関連の機能。', '돈 관련 기능.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Player_Title')" @keydown.enter="customDisplayPages.setPage('CDI_Player_Title')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Title</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Shown in the middle of the screen.', '畫面中間顯示。', '画面中间显示。', '画面中央に表示します。', '화면 가운데에 표시합니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>