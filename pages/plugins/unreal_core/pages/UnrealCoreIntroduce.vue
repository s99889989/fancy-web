<script setup lang="ts">
import { findProduct } from '~/utils/docs'
const { t } = useLang()
const mod = findProduct('mod_unreal_core')
const page = (id: string) => ({ path: '/plugins/unreal_core/UnrealCoreIndex', query: { page: id } })
</script>

<template>
  <h1>UnrealCore</h1>
  <p class="lead">{{ t(['UnrealCore lets a server control what players see on their screens.', 'UnrealCore 讓伺服器控制玩家畫面上看到的內容。', 'UnrealCore 让服务器控制玩家画面上看到的内容。']) }}</p>

  <h2>{{ t(['Features', '功能', '功能']) }}</h2>
  <ul>
    <li><NuxtLink :to="page('UCP_Config_HUD')">{{ t(['Custom HUDs', '自訂 HUD', '自定义 HUD']) }}</NuxtLink></li>
    <li><NuxtLink :to="page('UCP_Config_GUI')">{{ t(['Custom GUIs', '自訂 GUI', '自定义 GUI']) }}</NuxtLink></li>
    <li>{{ t(['Custom player animations', '自訂人物動作', '自定义人物动作']) }}</li>
    <li>{{ t(['Custom mob models and animations', '自訂生物模型與動作', '自定义生物模型与动作']) }}</li>
    <li>{{ t(['Custom equipment models', '自訂裝備模型', '自定义装备模型']) }}</li>
  </ul>

  <h2>{{ t(['Installation', '安裝方式', '安装方式']) }}</h2>
  <ol>
    <li>{{ t(['Choose matching versions on', '選擇互相搭配的版本：', '选择互相搭配的版本：']) }} <NuxtLink :to="page('UnrealCoreDownLoad')">{{ t(['Versions & download', '版本與下載', '版本与下载']) }}</NuxtLink></li>
    <li>{{ t(['Server: put the plugin in the plugins folder and restart.', '伺服器：把插件放進 plugins 資料夾並重新啟動。', '服务器：把插件放进 plugins 文件夹并重新启动。']) }}</li>
    <li>{{ t(['Server: the plugin itself is an API. For GUIs, HUDs and other features, install', '伺服器：插件本身是 API，要使用 GUI、HUD 等功能，還要安裝', '服务器：插件本身是 API，要使用 GUI、HUD 等功能，还要安装']) }} <NuxtLink :to="page('UCP_Addons')">{{ t(['add-ons', '附屬插件', '附属插件']) }}</NuxtLink></li>
    <li>{{ t(['Players: put the mod in the mods folder.', '玩家：把模組放進 mods 資料夾。', '玩家：把模组放进 mods 文件夹。']) }} <NuxtLink :to="mod.path">{{ t(['About the mod', '模組說明', '模组说明']) }}</NuxtLink></li>
    <li>{{ t(['Set Language in config.yml to English, Chinese_TW or Chinese_CN, then run', '把 config.yml 的 Language 設成 English、Chinese_TW 或 Chinese_CN，然後執行', '把 config.yml 的 Language 设成 English、Chinese_TW 或 Chinese_CN，然后执行']) }} <code>/uc reload</code></li>
  </ol>

  <h2>config.yml</h2>
  <pre><code>#語言(英語,繁體中文,簡體中文)
#Language (English,Chinese_TW,Chinese_CN)
Language: English

#停用連線訊息
#Disable connection messages
ConnectionMessageDisable:
  Player: false
  Console: false</code></pre>
</template>
