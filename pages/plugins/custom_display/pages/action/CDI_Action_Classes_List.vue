<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['For classes', 'Class專用', 'Class专用', 'クラス専用', '클래스 전용']) }}</p>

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
        <th @click="customDisplayPages.setPage('CDI_Classes_CustomPoint')" @keydown.enter="customDisplayPages.setPage('CDI_Classes_CustomPoint')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">CustomPoint</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Points. (Gained on level up and used to raise attribute points)', '點數。(升級時所獲得的點數，可用來升級屬性點)', '点数。(升级时所获得的点数，可用来升级属性点)', 'ポイント。(レベルアップ時に得られ、ステータスポイントの強化に使えます)', '포인트. (레벨 업 시 얻으며 능력치 포인트를 올리는 데 사용합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Classes_AttributePoint')" @keydown.enter="customDisplayPages.setPage('CDI_Classes_AttributePoint')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">AttributePoint</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Attribute points. (A character statistic. Put its placeholder in the Damage action to increase skill damage)', '屬性點。(人物的一項統計屬性，可以把此屬性的佔位符放到Damage動作，來增加技能攻擊)', '属性点。(人物的一项统计属性，可以把此属性的占位符放到Damage动作，来增加技能攻击)', 'ステータスポイント。(キャラクターの統計ステータス。このプレースホルダーを Damage アクションに入れるとスキル攻撃を強化できます)', '능력치 포인트. (캐릭터의 통계 능력치로, 이 플레이스홀더를 Damage 액션에 넣어 스킬 공격을 높일 수 있습니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Classes_ClassAttr')" @keydown.enter="customDisplayPages.setPage('CDI_Classes_ClassAttr')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">ClassAttr</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Set a temporary class attribute.', '設置臨時職業屬性。', '设置临时职业属性。', '一時的なクラスステータスを設定します。', '임시 클래스 능력치를 설정합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="customDisplayPages.setPage('CDI_Classes_SetSkillLevel')" @keydown.enter="customDisplayPages.setPage('CDI_Classes_SetSkillLevel')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">SetSkillLevel</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Skill-related operations.', '技能相關的操作。', '技能相关的操作。', 'スキル関連の操作。', '스킬 관련 작업.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>