<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Meta Action', '元動作', '元动作', 'メタアクション', '메타 액션']) }}</p>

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
        <th @click="customDisplayPages.setPage('CDI_Meta_Action')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_Action')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Action</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Can trigger other action lists.', '可以觸發其他動作列表。', '可以触发其他动作列表。', 'ほかのアクションリストを実行できます。', '다른 액션 목록을 실행할 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_Break')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_Break')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Break</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Decide whether to stop the actions based on a condition.', '依照條件判斷是否中斷動作。', '依照条件判断是否中断动作。', '条件に応じてアクションを中断するか判定します。', '조건에 따라 액션을 중단할지 판단합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_Delay')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_Delay')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Delay</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Delay.', '延遲。', '延迟。', '遅延。', '지연.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_FixedPoint')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_FixedPoint')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">FixedPoint</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Fixed-point continuous action.', '定點持續動作。', '定点持续动作。', '固定地点での継続アクション。', '고정 지점 지속 액션.']) }}</p>
        </td>
      </tr>


      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_LocPng')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_LocPng')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">LocPng</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Run actions at coordinates taken from a PNG image.', '依照PNG圖片給座標動作。', '依照PNG图片给座标动作。', 'PNG 画像をもとに座標へアクションを実行します。', 'PNG 이미지에 따라 좌표에서 액션을 실행합니다.']) }}</p>
        </td>
      </tr>


      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_Loop')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_Loop')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Loop</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Run an action list repeatedly for a period of time.', '可以在時間內持續觸發動作列表。', '可以在时间内持续触发动作列表。', '一定時間、アクションリストを繰り返し実行します。', '일정 시간 동안 액션 목록을 반복 실행합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_Orbital')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_Orbital')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Orbital</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Orbital continuous action.', '軌道式持續動作。', '轨道式持续动作。', '軌道型の継続アクション。', '궤도형 지속 액션.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Meta_SwitchAction')" @keydown.enter="customDisplayPages.setPage('CDI_Meta_SwitchAction')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">SwitchAction</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Choose an action by condition.', '條件選擇動作。', '条件选择动作。', '条件でアクションを選択します。', '조건에 따라 액션을 선택합니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>