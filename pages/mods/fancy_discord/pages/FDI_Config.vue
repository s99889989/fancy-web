<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['language - The language.', 'language - 語言設定。', 'language - 语言设置。', 'language - 言語設定。', 'language - 언어 설정.']) }}</p>
  <p class="text-2xl dark:text-white">bot_token - {{ t(['The bot token:', '機器人的 Token：', '机器人的 Token：', 'Bot のトークン：', '봇 토큰:']) }} <a href="https://discord.com/developers/applications" target="_blank">Discord Developer Portal</a></p>
  <p class="text-2xl dark:text-white">{{ t(['bot_channel - The Discord channel ID. Right-click the channel, it is the last item in the menu.', 'bot_channel - Discord 的頻道 ID，在頻道上按右鍵，選單最下面就是。', 'bot_channel - Discord 的频道 ID，在频道上按右键，菜单最下面就是。', 'bot_channel - Discord のチャンネル ID。チャンネルを右クリックし、メニューの一番下からコピーできます。', 'bot_channel - Discord 채널 ID. 채널을 오른쪽 클릭하면 메뉴 맨 아래에 있습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['status_check_time - How often to update the channel topic and check the TPS warning. Because of Discord limits, the topic does not change every time.', 'status_check_time - 更新頻道主題和判斷 TPS 警告的間隔時間。因為 Discord 本身的限制，頻道主題不一定每次都會更新。', 'status_check_time - 更新频道主题和判断 TPS 警告的间隔时间。因为 Discord 本身的限制，频道主题不一定每次都会更新。', 'status_check_time - チャンネルのトピックを更新し、TPS 警告を判定する間隔。Discord の制限により、トピックは毎回更新されるとは限りません。', 'status_check_time - 채널 주제를 바꾸고 TPS 경고를 판단하는 간격. Discord 자체 제한 때문에 채널 주제가 매번 바뀌지는 않습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['advancement_message - Whether to show player advancements in the Discord channel.', 'advancement_message - 是否在 Discord 頻道顯示玩家的成就。', 'advancement_message - 是否在 Discord 频道显示玩家的成就。', 'advancement_message - プレイヤーの進捗を Discord チャンネルに表示するかどうか。', 'advancement_message - 플레이어의 발전 과제를 Discord 채널에 표시할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['death_message - Whether to show player deaths in the Discord channel.', 'death_message - 是否在 Discord 頻道顯示玩家死亡。', 'death_message - 是否在 Discord 频道显示玩家死亡。', 'death_message - プレイヤーの死亡を Discord チャンネルに表示するかどうか。', 'death_message - 플레이어의 사망을 Discord 채널에 표시할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['rebirth_message - Whether to show player respawns in the Discord channel.', 'rebirth_message - 是否在 Discord 頻道顯示玩家重生。', 'rebirth_message - 是否在 Discord 频道显示玩家重生。', 'rebirth_message - プレイヤーのリスポーンを Discord チャンネルに表示するかどうか。', 'rebirth_message - 플레이어의 리스폰을 Discord 채널에 표시할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['tps_warning_message - Whether to send TPS warnings to the Discord channel.', 'tps_warning_message - 是否在 Discord 頻道發送 TPS 警告。', 'tps_warning_message - 是否在 Discord 频道发送 TPS 警告。', 'tps_warning_message - Discord チャンネルに TPS 警告を送信するかどうか。', 'tps_warning_message - Discord 채널에 TPS 경고를 보낼지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['tps_lower_than - A warning is sent when the TPS is below this value.', 'tps_lower_than - 低於此值就會發送警告。', 'tps_lower_than - 低于此值就会发送警告。', 'tps_lower_than - この値を下回ると警告を送信します。', 'tps_lower_than - 이 값보다 낮으면 경고를 보냅니다.']) }}</p>

  <div class="flex justify-center">
    <img loading="lazy" class="w-100" src="/mods/fancy_discord/fancydiscord_config.png" alt="">
  </div>

</template>

<style scoped>

</style>