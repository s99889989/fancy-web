<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['auto_clear - Whether to clear automatically.', 'auto_clear - 是否開啟自動清理。', 'auto_clear - 是否开启自动清理。', 'auto_clear - 自動削除を有効にするかどうか。', 'auto_clear - 자동 제거를 켤지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['auto_clear_delay - How often to clear automatically (in seconds)', 'auto_clear_delay - 多久自動清理一次（單位為秒）', 'auto_clear_delay - 多久自动清理一次（单位为秒）', 'auto_clear_delay - 自動削除の間隔（秒）', 'auto_clear_delay - 자동 제거 간격(초)']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['player_show_message - Whether to warn players. Warnings start 30 seconds before clearing.', 'player_show_message - 是否提醒玩家即將清理，清理前 30 秒開始提醒。', 'player_show_message - 是否提醒玩家即将清理，清理前 30 秒开始提醒。', 'player_show_message - プレイヤーに削除を知らせるかどうか。削除の 30 秒前から通知します。', 'player_show_message - 플레이어에게 제거를 알릴지 여부. 제거 30초 전부터 알립니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['log_show_message - Whether to show clearing messages in the console.', 'log_show_message - 是否在控制台顯示清理訊息。', 'log_show_message - 是否在控制台显示清理消息。', 'log_show_message - コンソールに削除メッセージを表示するかどうか。', 'log_show_message - 콘솔에 제거 메시지를 표시할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['clear_pet - Whether to clear players\' pets.', 'clear_pet - 是否清理玩家的寵物。', 'clear_pet - 是否清理玩家的宠物。', 'clear_pet - プレイヤーのペットを削除するかどうか。', 'clear_pet - 플레이어의 펫을 제거할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['clear_mob - Whether to clear mobs.', 'clear_mob - 是否清理生物。', 'clear_mob - 是否清理生物。', 'clear_mob - モブを削除するかどうか。', 'clear_mob - 생물을 제거할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['greater_mob_amount - Mobs are cleared only when there are more than this.', 'greater_mob_amount - 生物數量大於此值才會清理。', 'greater_mob_amount - 生物数量大于此值才会清理。', 'greater_mob_amount - モブの数がこの値を超えると削除します。', 'greater_mob_amount - 생물 수가 이 값보다 많아야 제거합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['clear_item - Whether to clear items.', 'clear_item - 是否清理物品。', 'clear_item - 是否清理物品。', 'clear_item - アイテムを削除するかどうか。', 'clear_item - 아이템을 제거할지 여부.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['greater_item_amount - Items are cleared only when there are more than this.', 'greater_item_amount - 物品數量大於此值才會清理。', 'greater_item_amount - 物品数量大于此值才会清理。', 'greater_item_amount - アイテムの数がこの値を超えると削除します。', 'greater_item_amount - 아이템 수가 이 값보다 많아야 제거합니다.']) }}</p>
  <div class="flex justify-center">
    <img loading="lazy" class="w-100" src="/mods/fancy_clear/fancyclear_config.png" alt="">
  </div>
</template>

<style scoped>

</style>