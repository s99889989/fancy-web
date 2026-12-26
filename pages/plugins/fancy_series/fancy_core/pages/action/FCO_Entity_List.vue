<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Targets an entity', '目標為實體', '目标为实体', '対象がエンティティ', '대상이 엔티티']) }}</p>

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
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Attribute')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Attribute')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Attribute</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Set a temporary attribute.', '設置臨時屬性。', '设置临时属性。', '一時的なステータスを設定します。', '임시 속성을 설정합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_CustomValue')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_CustomValue')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">CustomValue</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Custom value.', '自訂值。', '自定义值。', 'カスタム値。', '사용자 지정 값.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Damage')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Damage')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Damage</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Deal the specified damage.', '造成指定傷害。', '造成指定伤害。', '指定したダメージを与えます。', '지정한 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_DCMessage')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_DCMessage')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">DCMessage</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Send a message to Discord.', '向Discord發送訊息。', '向Discord发送消息。', 'Discord にメッセージを送信します。', 'Discord에 메시지를 보냅니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Glow')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Glow')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Glow</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Makes the target glow.', '使目標發光。', '使目标发光。', '対象を発光させます。', '대상을 발광시킵니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Heal')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Heal')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Heal</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Restore the target\'s health.', '恢復目標血量。', '恢复目标血量。', '対象の体力を回復します。', '대상의 체력을 회복합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Invisible')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Invisible')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Invisible</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Make the target and its equipment invisible.', '使目標隱形包括裝備。', '使目标隐形包括装备。', '対象を装備ごと透明にします。', '대상을 장비까지 투명하게 만듭니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_LoggerInfo')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_LoggerInfo')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">LoggerInfo</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show a message in the console.', '在後台顯示訊息。', '在后台显示消息。', 'コンソールにメッセージを表示します。', '콘솔에 메시지를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Message')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Message')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Message</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Send chat messages.', '發送聊天訊息。', '发送聊天消息。', 'チャットメッセージを送信します。', '채팅 메시지를 보냅니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Move')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Move')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Move</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Move the target a certain distance.', '使目標移動一段距離。', '使目标移动一段距离。', '対象を一定距離移動させます。', '대상을 일정 거리 이동시킵니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_MythicSkill')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_MythicSkill')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">MythicSkill</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Use the skills of MythicMobs.', '使用MythicMobs的技能。', '使用MythicMobs的技能。', 'MythicMobs のスキルを使用します。', 'MythicMobs 스킬을 사용합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Name')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Name')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Name</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Customize the display name. Only the display changes, not the real name.', '自訂顯示名稱，只改變顯示，實際並不修改。', '自定义显示名称，只改变显示，实际并不修改。', '表示名を変更します。表示だけが変わり、実際の名前は変わりません。', '표시 이름을 변경합니다. 표시만 바뀌고 실제 이름은 바뀌지 않습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_PotionEffect')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_PotionEffect')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">PotionEffect</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Add potion effect to the target.', '向目標添加藥水效果。', '向目标添加药水效果。', '対象にポーション効果を付与します。', '대상에게 포션 효과를 부여합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Teleport')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Teleport')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Teleport</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Teleport to the specified location.', '瞬間到指定位置。', '瞬间到指定位置。', '指定した位置へ瞬間移動します。', '지정한 위치로 순간이동합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th @click="fancyCoreSidebar.setPage('FCO_Entity_Threat')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Entity_Threat')" data-doc-link role="link" tabindex="0" scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Threat</p>

        </th>
        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Threat value. (Requires MythicMobs)', '仇恨值。(需要MythicMobs)', '仇恨值。(需要MythicMobs)', 'ヘイト値。(MythicMobs が必要です)', '위협 수준. (MythicMobs 필요)']) }}</p>
        </td>
      </tr>



      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>