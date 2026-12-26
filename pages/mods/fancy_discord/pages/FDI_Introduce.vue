<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Description', '說明', '说明', '説明', '설명']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['What this mod does', '模組功能', '模组功能', 'この MOD の機能', '이 모드의 기능']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Sends chat, deaths, advancements and other server information to a Discord channel.', '把伺服器內玩家的聊天、死亡、成就等資訊傳到 Discord 頻道。', '把服务器内玩家的聊天、死亡、成就等信息传到 Discord 频道。', 'サーバー内のチャット、死亡、進捗などの情報を Discord チャンネルに送信します。', '서버 플레이어의 채팅, 사망, 발전 과제 등의 정보를 Discord 채널로 보냅니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Sends messages from the Discord channel to the Minecraft server.', '把 Discord 頻道的訊息傳到 Minecraft 伺服器。', '把 Discord 频道的消息传到 Minecraft 服务器。', 'Discord チャンネルのメッセージを Minecraft サーバーに送信します。', 'Discord 채널의 메시지를 Minecraft 서버로 보냅니다.']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Configuration file location', '設定檔位置', '配置文件位置', '設定ファイルの場所', '설정 파일 위치']) }}</p>
  <p class="text-2xl dark:text-white">config/FancyDiscord</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Supported languages', '支援語言', '支持语言', '対応言語', '지원 언어']) }}</p>
  <p class="text-2xl dark:text-white">English,简体中文,繁體中文,Brazilian Portuguese,한국어</p>
  <p class="text-2xl dark:text-white">{{ t(['If you want to improve a translation or help with another language, send the translated file to the Discord group and I will add it in the next update.', '如果覺得翻譯不夠好，或想幫忙翻譯其他語言，可以把翻譯好的檔案傳到 Discord 群組，我會在下次更新時加入模組。', '如果觉得翻译不够好，或想帮忙翻译其他语言，可以把翻译好的文件传到 Discord 群组，我会在下次更新时加入模组。', '翻訳を改善したい、またはほかの言語の翻訳を手伝いたい場合は、翻訳したファイルを Discord グループに送ってください。次の更新で MOD に追加します。', '번역이 부족하다고 느끼거나 다른 언어 번역을 돕고 싶다면 번역한 파일을 Discord 그룹에 보내 주세요. 다음 업데이트 때 모드에 추가하겠습니다.']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Notes', '注意事項', '注意事项', '注意事項', '주의 사항']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Add -Dfile.encoding=UTF-8 to the startup arguments so messages are not garbled.', '請在啟動參數加上 -Dfile.encoding=UTF-8，避免訊息顯示亂碼。', '请在启动参数加上 -Dfile.encoding=UTF-8，避免消息显示乱码。', 'メッセージの文字化けを防ぐため、起動引数に -Dfile.encoding=UTF-8 を追加してください。', '메시지가 깨지지 않도록 시작 인수에 -Dfile.encoding=UTF-8을 추가해 주세요.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The 1.7.10 version also needs FancyDiscordCore.', '1.7.10 版必須另外安裝 FancyDiscordCore 才能使用。', '1.7.10 版必须另外安装 FancyDiscordCore 才能使用。', '1.7.10 版を使うには FancyDiscordCore も必要です。', '1.7.10 버전은 FancyDiscordCore를 함께 설치해야 사용할 수 있습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The 1.7.10 version does not show achievements, and the Discord commands for TPS and player count do not work.', '1.7.10 版不會顯示成就，也不能在 Discord 用指令查看 TPS 和人數。', '1.7.10 版不会显示成就，也不能在 Discord 用指令查看 TPS 和人数。', '1.7.10 版では実績が表示されず、Discord から TPS や人数を確認するコマンドも使えません。', '1.7.10 버전은 업적을 표시하지 않으며, Discord에서 TPS와 인원수를 확인하는 명령어도 사용할 수 없습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['1.17.1 shows an error message, but it still works.', '1.17.1 會顯示錯誤訊息，但不影響使用。', '1.17.1 会显示错误消息，但不影响使用。', '1.17.1 ではエラーメッセージが表示されますが、使用には影響ありません。', '1.17.1에서는 오류 메시지가 표시되지만 사용에는 문제가 없습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Advancement messages are empty on Fabric 1.16.5 and 1.17.1. There is no fix yet.', 'Fabric 1.16.5 和 1.17.1 的成就訊息是空的，目前還沒有解決方法。', 'Fabric 1.16.5 和 1.17.1 的成就消息是空的，目前还没有解决方法。', 'Fabric 1.16.5 と 1.17.1 では進捗メッセージが空になります。今のところ解決方法はありません。', 'Fabric 1.16.5와 1.17.1의 발전 과제 메시지는 비어 있으며, 아직 해결 방법이 없습니다.']) }}</p>

</template>

<style scoped>

</style>