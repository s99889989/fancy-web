<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show chat messages on Discord.', '說話訊息在Discord顯示。', '说话消息在Discord显示。', 'チャットを Discord に表示します。', '채팅 메시지를 Discord에 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=ChatDiscord] ~onChat</code>
  </pre>
  <pre class="mt-5 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ChatDiscord:
  Action:
  - 'DCMessage[m=:speech_balloon: &dc_self_name&: &dc_chat_message&;c=123456789123456]'</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">dc_self_name:
  message:
  - content[&lt;cd_self_base_name>]

dc_chat_message:
  message:
  - content[&lt;cd_self_player_last_chat>]</code>
  </pre>

</template>

<style scoped>

</style>