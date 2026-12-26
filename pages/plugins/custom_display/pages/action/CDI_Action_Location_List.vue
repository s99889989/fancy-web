<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Targets a location', '目標為座標', '目标为座标', '対象が座標', '대상이 좌표']) }}</p>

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
        <th @click="customDisplayPages.setPage('CDI_Location_Block')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Block')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Block</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Place a block.', '放置方塊。', '放置方块。', 'ブロックを設置します。', '블록을 설치합니다.']) }}</p>
        </td>
      </tr>



      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Guise')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Guise')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Guise</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Disguised item, such as an item on an armor stand\'s head.', '偽裝物品。', '伪装物品。', '偽装アイテム。', '위장 아이템.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Hologram')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Hologram')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Hologram</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show a hologram.', '全息顯示。', '全息显示。', 'ホログラム表示。', '홀로그램 표시.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Light')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Light')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Light</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Glows like a torch.', '發出類似火把的亮光。', '发出类似火把的亮光。', '松明のような光を発します。', '횃불 같은 빛을 냅니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Model')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Model')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Model</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['ModelEngine entity.', 'ModelEngine實體。', 'ModelEngine实体。', 'ModelEngine のエンティティ。', 'ModelEngine 엔티티.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Particle')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Particle')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Particle</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Particles.', '粒子。', '粒子。', 'パーティクル。', '파티클.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Location_Sound')" @keydown.enter="customDisplayPages.setPage('CDI_Location_Sound')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Sound</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Sound.', '聲音。', '声音。', 'サウンド。', '소리.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>