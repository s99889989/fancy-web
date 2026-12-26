<script setup lang="ts">
import { products } from '~/utils/docs'
const { t } = useLang()
const series = products.filter(p => p.kind === 'series')
</script>

<template>
  <h1>CustomDisplay</h1>
  <p class="callout">{{ t(['CustomDisplay no longer gets new features, only repairs. Its functions are being split into the Fancy series.', 'CustomDisplay 不再新增功能，只做修復。功能會拆分到 Fancy 系列插件。', 'CustomDisplay 不再新增功能，只做修复。功能会拆分到 Fancy 系列插件。', 'CustomDisplay は新機能の追加を終了し、修正のみ行います。機能は Fancy シリーズのプラグインに分割していきます。', 'CustomDisplay는 더 이상 새 기능을 추가하지 않고 수정만 합니다. 기능은 Fancy 시리즈 플러그인으로 나뉩니다.']) }}</p>

  <img src="/plugins/custom_display/idtroduce/custom_display_1.png" alt="CustomDisplay">
  <img src="/plugins/custom_display/idtroduce/custom_display_2.png" alt="CustomDisplay">

  <h2>{{ t(['Required plugins', '前置插件', '前置插件', '前提プラグイン', '필수 플러그인']) }}</h2>
  <ul><li>HolographicDisplays</li><li>PlaceholderAPI</li><li>ProtocolLib</li></ul>
  <p>{{ t(['The examples use the Player expansion of PlaceholderAPI. Install it, or they will not display correctly.', '範例使用了 PlaceholderAPI 的 Player 擴充，必須安裝才能正常顯示。', '示例使用了 PlaceholderAPI 的 Player 扩展，必须安装才能正常显示。', '例では PlaceholderAPI の Player 拡張を使っています。インストールしないと正しく表示されません。', '예시는 PlaceholderAPI의 Player 확장을 사용합니다. 설치하지 않으면 올바르게 표시되지 않습니다.']) }}</p>
  <p>{{ t(['If your current version works, you do not need to update.', '目前的版本沒有問題的話，不一定要更新到最新版。', '目前的版本没有问题的话，不一定要更新到最新版。', '今のバージョンで問題がなければ、最新版に更新する必要はありません。', '현재 버전에 문제가 없다면 꼭 최신 버전으로 업데이트하지 않아도 됩니다.']) }}</p>

  <h2>{{ t(['Fancy series', 'Fancy 系列', 'Fancy 系列', 'Fancy シリーズ', 'Fancy 시리즈']) }}</h2>
  <ul><li v-for="p in series" :key="p.id"><NuxtLink :to="p.path">{{ p.name }}</NuxtLink>：{{ t(p.summary) }}</li></ul>
</template>
