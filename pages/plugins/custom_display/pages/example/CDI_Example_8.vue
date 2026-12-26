<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show an emoji above the head with a command.', '使用指令觸發，在頭上顯示表情符號。', '使用指令触发，在头上显示表情符号。', 'コマンドで頭上に絵文字を表示します。', '명령어로 머리 위에 이모티콘을 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=EmojiHelpHD] ~onCommand</code>
  </pre>
  <p class="text-2xl dark:text-white">{{ t(['Type /cd cast !help to show the text you want above the head', '如果輸入/cd cast !help就在頭上顯示想要顯示的字', '如果输入/cd cast !help就在头上显示想要显示的字', '/cd cast !help と入力すると、頭上に好きな文字を表示します', '/cd cast !help를 입력하면 원하는 글자를 머리 위에 표시합니다']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">EmojiHelpHD:
  Action:
  - Break[ct=Equals;cp=&hd_emoji_command&~!help]
  - Hologram[m=䂞] @LocSelf{LA=0|&hd_emoji_height&|0}
  - Delay[t=1]
  - Hologram[RM=1;m=䂟]
  - Delay[t=1]
  - Hologram[RM=1;m=䂠]
  - Delay[t=1]
  - Hologram[RM=1;m=䂡]
  - Delay[t=1]
  - Hologram[RM=1;m=䂢]
  - Delay[t=1]
  - Hologram[RM=1;m=䂣]
  - Delay[t=1]
  - Hologram[RM=1;m=䂤]
  - Hologram[teleport=true]  @LocSelf{LA=0|&hd_emoji_height&|0}
  - Delay[t=1]
  - Hologram[RM=1;m=䂥]
  - Delay[t=1]
  - Hologram[RM=1;m=䂦]
  - Delay[t=1]
  - Hologram[RM=1;m=䂧]
  - Delay[t=1]
  - Hologram[RM=1;m=䂨]
  - Delay[t=1]
  - Hologram[RM=1;m=䂩]
  - Delay[t=1]
  - Hologram[RM=1;m=䂪]
  - Delay[t=1]
  - Hologram[RM=1;m=䂫]
  - Delay[t=1]
  - Hologram[RM=1;m=䂞]
  - Hologram[teleport=true]  @LocSelf{LA=0|&hd_emoji_height&|0}
  - Delay[t=1]
  - Hologram[RM=1;m=䂟]
  - Delay[t=1]
  - Hologram[RM=1;m=䂠]
  - Delay[t=1]
  - Hologram[RM=1;m=䂡]
  - Delay[t=1]
  - Hologram[RM=1;m=䂢]
  - Delay[t=1]
  - Hologram[RM=1;m=䂣]
  - Delay[t=1]
  - Hologram[RM=1;m=䂤]
  - Delay[t=1]
  - Hologram[RM=1;m=䂥]
  - Delay[t=1]
  - Hologram[RM=1;m=䂦]
  - Delay[t=1]
  - Hologram[RM=1;m=䂧]
  - Hologram[teleport=true]  @LocSelf{LA=0|&hd_emoji_height&|0}
  - Delay[t=1]
  - Hologram[RM=1;m=䂨]
  - Delay[t=1]
  - Hologram[RM=1;m=䂩]
  - Delay[t=1]
  - Hologram[RM=1;m=䂪]
  - Delay[t=1]
  - Hologram[RM=1;m=䂫]
  - Hologram[delete=true]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#表情符號的顯示高度(以自身身高+0.5)
#The display height of the emoji (with your own height +0.5)
hd_emoji_height:
  message:
  - content[&lt;cd_self_base_height>+0.5]
  - math[fc=Arith]

#最後使用的/cd cast ??指令內容
#The last used /cd cast ?? command content
hd_emoji_command:
  message:
  - content[&lt;cd_self_player_cast_command>]</code>
  </pre>

</template>

<style scoped>

</style>