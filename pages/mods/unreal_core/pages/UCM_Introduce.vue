<script setup lang="ts">
import { findProduct } from '~/utils/docs'
import { dependencies } from '~/utils/unrealcore'
const { t } = useLang()
const plugin = findProduct('unreal_core')
const mod = findProduct('mod_unreal_core')
</script>

<template>
  <h1>UnrealCore</h1>
  <p class="lead">{{ t(['A client mod that lets servers show custom screens and models. Installed on its own it changes nothing; the server also needs the UnrealCore plugin.', '讓伺服器顯示自訂畫面與模型的客戶端模組。只裝模組不會有任何變化，伺服器也要安裝 UnrealCore 插件。', '让服务器显示自定义画面与模型的客户端模组。只装模组不会有任何变化，服务器也要安装 UnrealCore 插件。']) }}</p>

  <h2>{{ t(['Features', '功能', '功能']) }}</h2>
  <ul>
    <li>{{ t(['Custom GUIs and HUDs: buttons, icons, health bars and more', '自訂 GUI 與 HUD：按鈕、圖示、血條等', '自定义 GUI 与 HUD：按钮、图标、血条等']) }}</li>
    <li>{{ t(['Player and mob models with their own animations', '玩家與生物的模型和動作', '玩家与生物的模型和动作']) }}</li>
    <li>{{ t(['Video playback with WaterMedia', '搭配 WaterMedia 播放影片', '搭配 WaterMedia 播放视频']) }}</li>
  </ul>

  <h2>{{ t(['Installation', '安裝方式', '安装方式']) }}</h2>
  <ol>
    <li>{{ t(['Find the file for your loader and Minecraft version on', '依載入器與 Minecraft 版本選擇檔案：', '按加载器与 Minecraft 版本选择文件：']) }} <NuxtLink :to="{ path: mod.path, query: { page: 'UCM_DownLoad' } }">{{ t(['Versions & download', '版本與下載', '版本与下载']) }}</NuxtLink></li>
    <li>{{ t(['Put it in the mods folder.', '放進 mods 資料夾。', '放进 mods 文件夹。']) }}</li>
    <li>{{ t(['On Fabric, also install', '使用 Fabric 時，另外安裝', '使用 Fabric 时，另外安装']) }} <a :href="dependencies.fabricApi" target="_blank" rel="noopener">Fabric API</a></li>
    <li>{{ t(['To play videos, also install', '需要播放影片時，另外安裝', '需要播放视频时，另外安装']) }} <a :href="dependencies.waterMedia" target="_blank" rel="noopener">WaterMedia 2.1.16</a></li>
  </ol>
  <p>{{ t(['Running a server?', '你是伺服器管理員？', '你是服务器管理员？']) }} <NuxtLink :to="plugin.path">{{ t(['Plugin documentation', '插件說明', '插件说明']) }}</NuxtLink></p>
</template>
