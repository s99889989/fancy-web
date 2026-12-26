<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Description', '說明', '说明', '説明', '설명']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['What this mod does', '模組功能', '模组功能', 'この MOD の機能', '이 모드의 기능']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Regularly checks whether the number of mobs or items is above the limit.', '定期檢查生物或物品的數量是否超過設定值。', '定期检查生物或物品的数量是否超过设置值。', 'モブやアイテムの数が設定値を超えていないか定期的に確認します。', '생물이나 아이템의 수가 설정값을 넘는지 주기적으로 확인합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Too many can lower the TPS.', '數量過多可能導致 TPS 下降。', '数量过多可能导致 TPS 下降。', '数が多すぎると TPS が低下することがあります。', '수가 너무 많으면 TPS가 떨어질 수 있습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['They are cleared when the limit is exceeded.', '超過設定值時就會清理。', '超过设置值时就会清理。', '設定値を超えると削除します。', '설정값을 넘으면 제거합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Only mobs and items that are not on the blacklist are cleared.', '只清理不在黑名單內的生物或物品。', '只清理不在黑名单内的生物或物品。', 'ブラックリストにないモブやアイテムだけが対象です。', '블랙리스트에 없는 생물이나 아이템만 제거합니다.']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Configuration file location', '設定檔位置', '配置文件位置', '設定ファイルの場所', '설정 파일 위치']) }}</p>
  <p class="text-2xl dark:text-white">config/FancyClear.</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Supported languages', '支援語言', '支持语言', '対応言語', '지원 언어']) }}</p>
  <p class="text-2xl dark:text-white">English,简体中文,繁體中文,Brazilian Portuguese,한국어</p>
  <p class="text-2xl dark:text-white">{{ t(['If you want to improve a translation or help with another language, send the translated file to the Discord group and I will add it in the next update.', '如果覺得翻譯不夠好，或想幫忙翻譯其他語言，可以把翻譯好的檔案傳到 Discord 群組，我會在下次更新時加入模組。', '如果觉得翻译不够好，或想帮忙翻译其他语言，可以把翻译好的文件传到 Discord 群组，我会在下次更新时加入模组。', '翻訳を改善したい、またはほかの言語の翻訳を手伝いたい場合は、翻訳したファイルを Discord グループに送ってください。次の更新で MOD に追加します。', '번역이 부족하다고 느끼거나 다른 언어 번역을 돕고 싶다면 번역한 파일을 Discord 그룹에 보내 주세요. 다음 업데이트 때 모드에 추가하겠습니다.']) }}</p>

  <br/>
  <p class="text-3xl dark:text-white">{{ t(['Notes', '注意事項', '注意事项', '注意事項', '주의 사항']) }}</p>
  <p class="text-2xl text-orange-300">{{ t(['"black-list.json" lists the entities that should not be cleared.', '"black-list.json" 裡設定的是不要清理的實體。', '"black-list.json" 里设置的是不要清理的实体。', '"black-list.json" には、削除しないエンティティを設定します。', '"black-list.json"에는 제거하지 않을 엔티티를 설정합니다.']) }}</p>
  <p class="text-2xl text-orange-300">{{ t(['Automatic clearing is off by default in 1.2.', '1.2 版的自動清理預設為關閉。', '1.2 版的自动清理默认为关闭。', '1.2 では自動削除が初期状態でオフになっています。', '1.2에서는 자동 제거가 기본적으로 꺼져 있습니다.']) }}</p>
  <p class="text-2xl text-orange-300">{{ t(['Set up the "black-list" before turning on automatic clearing.', '請先設定好 "black-list"，再開啟自動清理。', '请先设置好 "black-list"，再开启自动清理。', '"black-list" を設定してから自動削除を有効にしてください。', '"black-list"를 설정한 뒤 자동 제거를 켜 주세요.']) }}</p>


  <p class="text-2xl dark:text-white">{{ t(['Add -Dfile.encoding=UTF-8 to the startup arguments so messages are not garbled.', '請在啟動參數加上 -Dfile.encoding=UTF-8，避免訊息顯示亂碼。', '请在启动参数加上 -Dfile.encoding=UTF-8，避免消息显示乱码。', 'メッセージの文字化けを防ぐため、起動引数に -Dfile.encoding=UTF-8 を追加してください。', '메시지가 깨지지 않도록 시작 인수에 -Dfile.encoding=UTF-8을 추가해 주세요.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['In testing so far, it works on both the server and the client.', '目前測試在伺服器端和客戶端都可以使用。', '目前测试在服务器端和客户端都可以使用。', '現在のテストでは、サーバーとクライアントの両方で使用できます。', '현재 테스트 결과 서버와 클라이언트에서 모두 사용할 수 있습니다.']) }}</p>


  <br/>
  <p class="text-3xl dark:text-white"></p>
  <p class="text-2xl dark:text-white"></p>


</template>

<style scoped>

</style>