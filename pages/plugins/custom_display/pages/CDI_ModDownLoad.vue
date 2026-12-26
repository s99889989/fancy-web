<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">ModDownLoad</p>

  <p class="text-2xl dark:text-white">{{ t(['Client mod download.', '客戶端模組下載。', '客户端模组下载。', 'クライアント MOD のダウンロード。', '클라이언트 모드 다운로드.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This mod can only be installed on the client and is used together with the CustomDisplay plugin.', '此模組只能安裝在客戶端，並搭配CustomDisplay插件做運用。', '此模组只能安装在客户端，并搭配CustomDisplay插件做运用。', 'この MOD はクライアントにのみ導入でき、CustomDisplay プラグインと組み合わせて使います。', '이 모드는 클라이언트에만 설치할 수 있으며 CustomDisplay 플러그인과 함께 사용합니다.']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Version', '版本', '版本', 'バージョン', '버전']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['CustomDisplay version', 'CustomDisplay版本', 'CustomDisplay版本', 'CustomDisplay のバージョン', 'CustomDisplay 버전']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Minecraft version', 'Minecraft版本', 'Minecraft版本', 'Minecraft のバージョン', 'Minecraft 버전']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Mod type', '模組類型', '模组类型', 'MOD の種類', '모드 종류']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Download', '下載', '下载', 'ダウンロード', '다운로드']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">1.0</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1.14.5</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1.16.5</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Forge</p>
        </td>
        <td class="px-6 py-4">
          <a class="text-base dark:text-white" href="https://www.dropbox.com/s/1xyv18s5gkc9ge4/customdisplayforge-1.16.5-1.0.jar?dl=1" target="_blank">DownLoad</a>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>