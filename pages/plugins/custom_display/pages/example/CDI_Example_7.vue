<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show chat messages above the head.', '在頭上顯示聊天訊息。', '在头上显示聊天消息。', '頭上にチャットメッセージを表示します。', '머리 위에 채팅 메시지를 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=ChatHD] ~onChat</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ChatHD:
  Action:
  - Loop[onStart=ChatHD-Start;onTime=ChatHD-Time;onEnd=ChatHD-End;period=3;duration=30]
ChatHD-Start:
  Action:
  - Hologram[m=䂭&hd_chat_message&䂯] @LocSelf{LA=0|&hd_chat_height&|0}
  - Hologram[m=䂰]
ChatHD-Time:
  Action:
  - Hologram[teleport=true] @LocAdd{LA=0|0.1|0}
ChatHD-End:
  Action:
  - Hologram[DeleteAll=true]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#聊天訊息起始高度(以自身身高+0.5)
#The starting height of the chat message (with one's own height + 0.5)
hd_chat_height:
  message:
  - content[&lt;cd_self_base_height>+0.5]
  - math[fc=Arith]

#聊天訊息
#Chat messages.
hd_chat_message:
  message:
  - content[&lt;cd_self_player_last_chat>]
  #在每個字加上框框字再回推，因為排版再把字往回推一點。
  #Add a box word to each word and push it back, because the typesetting pushes the word back a bit.
- Conver[function=ConverAddRL;m=>䂮,>䂮]</code>
  </pre>

</template>

<style scoped>

</style>