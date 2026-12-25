<script setup lang="ts">
import { modReleases, pluginReleases } from '~/utils/unrealcore'
const { t } = useLang()
</script>

<template>
  <h1>{{ t(['Versions & download', '版本與下載', '版本与下载']) }}</h1>
  <p class="lead">{{ t(['The server needs the plugin and every player needs the mod. Use the same generation on both sides: 2.0 with 2.0, 3.0 with 3.0.', '伺服器要裝插件，玩家要裝模組。兩邊要用同一代：2.0 配 2.0，3.0 配 3.0。', '服务器要装插件，玩家要装模组。两边要用同一代：2.0 配 2.0，3.0 配 3.0。']) }}</p>
  <GetFromCommunity />

  <h2>{{ t(['Server plugin', '伺服器插件', '服务器插件']) }}</h2>
  <div class="overflow-x-auto"><table>
    <thead><tr><th>{{ t(['Version', '版本', '版本']) }}</th><th>{{ t(['Server', '伺服器核心', '服务器核心']) }}</th><th>{{ t(['Works with mod', '搭配模組', '搭配模组']) }}</th></tr></thead>
    <tbody><tr v-for="r in pluginReleases" :key="r.version"><th scope="row">{{ r.version }}</th><td>{{ r.server }}</td><td>{{ r.mod }}</td></tr></tbody>
  </table></div>

  <h2>{{ t(['Client mod', '客戶端模組', '客户端模组']) }}</h2>
  <div class="overflow-x-auto"><table>
    <thead><tr><th>{{ t(['Version', '版本', '版本']) }}</th><th>{{ t(['Mod loader', '模組載入器', '模组加载器']) }}</th><th>Minecraft</th></tr></thead>
    <tbody><tr v-for="r in modReleases" :key="r.version + r.loader"><th scope="row">{{ r.version }}</th><td>{{ r.loader }}</td><td>{{ r.minecraft.join(t([', ', '、', '、'])) }}</td></tr></tbody>
  </table></div>
  <p>{{ t(['The Fabric version also needs Fabric API.', 'Fabric 版另外需要安裝 Fabric API。', 'Fabric 版另外需要安装 Fabric API。']) }}</p>
</template>
