<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>
  <p class="text-2xl dark:text-white">Op</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Permissions', '權限', '权限', '権限', '권한']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/cd help</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Show the command help.', '顯示指令介紹。', '显示指令介绍。', 'コマンドの説明を表示します。', '명령어 설명을 표시합니다.']) }}</p>
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/cd reload</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Reload the settings.', '重新讀取設定', '重新读取设置', '設定を再読み込みします', '설정을 다시 불러옵니다']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/cd changeclass &lt;player> &lt;classname></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Change class. (Keeps some attributes of the previous class)', '轉換職業。(繼承前一個職業的一些屬性等..)', '转换职业。(继承前一个职业的一些属性等..)', 'クラスを変更します。(以前のクラスのステータスなどを一部引き継ぎます)', '클래스를 변경합니다. (이전 클래스의 능력치 등을 일부 이어받습니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/cd rebirth &lt;player> &lt;classname></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Change class. (Keeps no data from before)', '轉換職業。(完全不繼承轉換前的任何資料)', '转换职业。(完全不继承转换前的任何资料)', 'クラスを変更します。(以前のデータは一切引き継ぎません)', '클래스를 변경합니다. (이전 데이터를 전혀 이어받지 않습니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">Player</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Permissions', '權限', '权限', '権限', '권한']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">/cd cast &lt;*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Run a custom command', '執行自訂的指令', '执行自定义的指令', 'カスタムコマンドを実行します', '사용자 지정 명령어를 실행합니다']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>