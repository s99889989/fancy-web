<script setup lang="ts">
import {useFancyCorePages} from "~/stores/plugins/fancy_series/fancy_core/useFancyCorePages";
const fancyCoreSidebar = useFancyCorePages();
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Some usage examples.', '一些使用上的範例。', '一些使用上的示例。', '使い方の例です。', '사용 예시입니다.']) }}</p>
  <p class="text-2xl text-red-500">{{ t(['The examples here may be outdated or wrong. The configuration pages are more accurate.', '這邊的範例可能是過時有錯誤的，設定說明才是比較準確的。', '这边的示例可能是过时有错误的，设置说明才是比较准确的。', 'ここの例は古くて誤りがある場合があります。設定の説明のほうが正確です。', '이 예시는 오래되어 틀린 부분이 있을 수 있습니다. 설정 설명이 더 정확합니다.']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Example number', '範例編號', '示例编号', '例の番号', '예시 번호']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_1')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_1')" data-doc-link role="link" tabindex="0">1</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show damage when attacking.', '攻擊顯示傷害。', '攻击显示伤害。', '攻撃時にダメージを表示します。', '공격할 때 피해를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_2')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_2')" data-doc-link role="link" tabindex="0">2</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show your health and mana in the ActionBar.', '在ActionBar顯示個人血量和魔量。', '在ActionBar显示个人血量和魔量。', 'ActionBar に自分の体力とマナを表示します。', 'ActionBar에 자신의 체력과 마나를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_3')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_3')" data-doc-link role="link" tabindex="0">3</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show the opponent\'s health or information in a BossBar.', '用BossBar顯示對方血量或資訊。', '用BossBar显示对方血量或信息。', 'BossBar に相手の体力や情報を表示します。', 'BossBar에 상대의 체력이나 정보를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_4')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_4')" data-doc-link role="link" tabindex="0">4</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Flash red when health is below a set value.', '血量低於設定值就顯示紅色閃爍。', '血量低于设置值就显示红色闪烁。', '体力が設定値を下回ると赤く点滅します。', '체력이 설정값보다 낮으면 빨갛게 깜박입니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_5')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_5')" data-doc-link role="link" tabindex="0">5</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show a red blood effect on the screen when attacked.', '被攻擊時在畫面上顯示紅色血效果。', '被攻击时在画面上显示红色血效果。', '攻撃を受けたとき、画面に赤い血のエフェクトを表示します。', '공격받을 때 화면에 붉은 피 효과를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_6')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_6')" data-doc-link role="link" tabindex="0">6</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show a mob\'s health in its name when you attack it.', '攻擊怪物讓怪物名稱顯示血量。', '攻击怪物让怪物名称显示血量。', 'モブを攻撃すると、モブの名前に体力を表示します。', '몹을 공격하면 몹 이름에 체력을 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_7')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_7')" data-doc-link role="link" tabindex="0">7</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show chat messages above the head.', '在頭上顯示聊天訊息。', '在头上显示聊天消息。', '頭上にチャットメッセージを表示します。', '머리 위에 채팅 메시지를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_8')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_8')" data-doc-link role="link" tabindex="0">8</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show an emoji above the head with a command.', '使用指令觸發，在頭上顯示表情符號。', '使用指令触发，在头上显示表情符号。', 'コマンドで頭上に絵文字を表示します。', '명령어로 머리 위에 이모티콘을 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_9')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_9')" data-doc-link role="link" tabindex="0">9</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show health and other information above a mob\'s head.', '在生物頭上顯示血量等資訊。', '在生物头上显示血量等信息。', 'モブの頭上に体力などの情報を表示します。', '몹의 머리 위에 체력 등의 정보를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_10')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_10')" data-doc-link role="link" tabindex="0">10</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Remove the heart particles shown when attacking.', '去除攻擊會顯示的愛心效果。', '去除攻击会显示的爱心效果。', '攻撃時に出るハートのエフェクトを消します。', '공격할 때 나오는 하트 효과를 제거합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_11')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_11')" data-doc-link role="link" tabindex="0">11</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show particles when attacking.', '攻擊顯示粒子特效。', '攻击显示粒子特效。', '攻撃時にパーティクルを表示します。', '공격할 때 파티클을 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_12')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_12')" data-doc-link role="link" tabindex="0">12</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Open a GUI and do things in it.', '打開GUI並做一些操作。', '打开GUI并做一些操作。', 'GUI を開いて操作します。', 'GUI를 열고 작업을 수행합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_13')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_13')" data-doc-link role="link" tabindex="0">13</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show your own information in a BossBar.', '用BossBar顯示自身訊息。', '用BossBar显示自身消息。', 'BossBar に自分の情報を表示します。', 'BossBar에 자신의 정보를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_14')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_14')" data-doc-link role="link" tabindex="0">14</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show damage when attacked.', '被攻擊顯示傷害。', '被攻击显示伤害。', '攻撃を受けたときにダメージを表示します。', '공격받을 때 피해를 표시합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base" @click="fancyCoreSidebar.setPage('FCO_Example_15')" @keydown.enter="fancyCoreSidebar.setPage('FCO_Example_15')" data-doc-link role="link" tabindex="0">15</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Show chat messages on Discord.', '說話顯示在Discord上面。', '说话显示在Discord上面。', 'チャットを Discord に表示します。', '채팅을 Discord에 표시합니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>