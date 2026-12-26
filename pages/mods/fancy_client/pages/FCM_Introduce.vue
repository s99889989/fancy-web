<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-3xl dark:text-white">{{ t(['What this mod does', '模組功能', '模组功能', 'この MOD の機能', '이 모드의 기능']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Adds features that give plugin servers more possibilities.', '新增一些功能，讓插件伺服器有更多可能。', '新增一些功能，让插件服务器有更多可能。', 'プラグインサーバーでできることを増やす機能を追加します。', '플러그인 서버에서 더 많은 것을 할 수 있도록 기능을 추가합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This is a companion mod for the FancyCore plugin.', '這是 FancyCore 插件的輔助模組。', '这是 FancyCore 插件的辅助模组。', 'FancyCore プラグインの補助 MOD です。', 'FancyCore 플러그인의 보조 모드입니다.']) }}</p>

  <p class="text-3xl dark:text-white mt-10">{{ t(['Notes', '注意事項', '注意事项', '注意事項', '주의 사항']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Only useful on servers that can run plugins.', '只適用於能使用插件的伺服器。', '只适用于能使用插件的服务器。', 'プラグインを使えるサーバーでのみ機能します。', '플러그인을 사용할 수 있는 서버에서만 쓸 수 있습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['It does nothing in single player.', '單人遊戲使用沒有任何功能。', '单人游戏使用没有任何功能。', 'シングルプレイでは何も機能しません。', '싱글플레이에서는 아무 기능도 없습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['There may still be many problems.', '可能還有不少問題。', '可能还有不少问题。', 'まだ多くの問題が残っている可能性があります。', '아직 문제가 많을 수 있습니다.']) }}</p>

</template>

<style scoped>

</style>