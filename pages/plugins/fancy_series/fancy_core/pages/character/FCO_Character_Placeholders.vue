<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Placeholders', '自訂字符', '占位符', 'プレースホルダー', '플레이스홀더']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-lg dark:text-white">{{ t(['Placeholders for the CustomDisplay plugin.', '這裡為CustomDisplay插件專用的佔位符。', '这里为CustomDisplay插件专用的占位符。', 'CustomDisplay プラグイン専用のプレースホルダーです。', 'CustomDisplay 플러그인 전용 플레이스홀더입니다.']) }}</p>

  <p class="text-2xl dark:text-white pt-10">{{ t(['Targets', '目標', '目标', 'ターゲット', '대상']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <p class="text-lg dark:text-white">{{ t(['Target selection', '目標選擇', '目标选择', 'ターゲットの選択', '대상 선택']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">&lt;fc_target</p>

        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Refers to the target.', '針對目標。', '针对目标。', '対象を指します。', '대상에게 적용됩니다.']) }}</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">&lt;fc_self</p>

        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Refers to yourself.', '針對自己。', '针对自己。', '自分を指します。', '자신에게 적용됩니다.']) }}</p>
        </td>

      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-lg dark:text-white pt-10">{{ t(['Target selection', '目標選擇', '目标选择', 'ターゲットの選択', '대상 선택']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base"></p>

        </th>

        <td class="px-6 py-4">
          <p class="text-base"></p>
          <p class="text-base"></p>
        </td>

      </tr>

      </tbody>
    </table>
  </div>


</template>

<style scoped>

</style>