<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
</script>

<template>
  <p class="text-4xl dark:text-white">目標為座標</p>
  <p class="text-2xl dark:text-white">Target as coordinates</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >動作</p>
          <p class="text-base" >Actions</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base">描述</p>
          <p class="text-base">Description</p>
        </th>

      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Block')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Block')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Block</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">放置方塊。</p>
          <p class="text-base">Place the block.</p>
        </td>
      </tr>



      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Guise')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Guise')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Guise</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">偽裝物品。</p>
          <p class="text-base">The effect of placing items on the head of the armor stand.</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Hologram')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Hologram')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Hologram</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">全息顯示。</p>
          <p class="text-base">HolographicDisplays.</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Light')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Light')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Light</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">發出類似火把的亮光。</p>
          <p class="text-base">Glows like a torch.</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Model')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Model')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Model</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">ModelEngine實體。</p>
          <p class="text-base">ModelEngine entity.</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Particle')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Particle')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Particle</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">粒子。</p>
          <p class="text-base">Particle</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Sound')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Sound')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Sound</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">聲音。</p>
          <p class="text-base">Sound</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>