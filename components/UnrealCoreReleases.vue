<script setup lang="ts">
import { resource } from '~/utils/addons'
import { dependencies, modDownload, modReleases, modSource, pluginReleases } from '~/utils/unrealcore'

const { t } = useLang()
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
const picked = reactive({ loader: '', minecraft: '', line: '' })
const filters = [
  { key: 'loader', label: ['Mod loader', '模組載入器', '模组加载器'], options: ['Forge', 'Fabric', 'NeoForge'] },
  { key: 'minecraft', label: ['Minecraft version', 'Minecraft 版本', 'Minecraft 版本'], options: unique(modReleases.map(r => r.minecraft)) },
  { key: 'line', label: ['UnrealCore', 'UnrealCore', 'UnrealCore'], options: ['2.0', '3.0'] },
] as const
const rows = computed(() => modReleases.filter(r => filters.every(f => !picked[f.key] || r[f.key] === picked[f.key])))
</script>

<template>
  <h1>{{ t(['Versions & download', '版本與下載', '版本与下载']) }}</h1>
  <p class="lead">{{ t(['The server needs the plugin and every player needs the mod. Use the same generation on both sides: 2.0 with 2.0, 3.0 with 3.0.', '伺服器要裝插件，玩家要裝模組。兩邊要用同一代：2.0 配 2.0，3.0 配 3.0。', '服务器要装插件，玩家要装模组。两边要用同一代：2.0 配 2.0，3.0 配 3.0。']) }}</p>

  <h2>{{ t(['Client mod', '客戶端模組', '客户端模组']) }}</h2>
  <div v-for="f in filters" :key="f.key" class="filter-row" role="group" :aria-label="t([...f.label])">
    <span>{{ t([...f.label]) }}</span>
    <button type="button" :aria-pressed="!picked[f.key]" @click="picked[f.key] = ''">{{ t(['All', '全部', '全部']) }}</button>
    <button v-for="o in f.options" :key="o" type="button" :aria-pressed="picked[f.key] === o" @click="picked[f.key] = o">{{ o }}</button>
  </div>
  <div v-if="rows.length" class="overflow-x-auto"><table class="compact">
    <thead><tr>
      <th>{{ t(['Mod loader', '模組載入器', '模组加载器']) }}</th><th>Minecraft</th>
      <th>{{ t(['Mod version', '模組版本', '模组版本']) }}</th><th>{{ t(['Loader version', '載入器版本', '加载器版本']) }}</th>
      <th>{{ t(['Server plugin', '搭配插件', '搭配插件']) }}</th><th>{{ t(['Download', '下載', '下载']) }}</th>
    </tr></thead>
    <tbody><tr v-for="r in rows" :key="r.loader + r.minecraft + r.line">
      <th scope="row">{{ r.loader }}</th><td>{{ r.minecraft }}</td><td>{{ r.version }}</td><td>{{ r.loaderVersion }}</td><td>{{ r.line }}</td>
      <td><a :href="modDownload[r.line]" target="_blank" rel="noopener">{{ t(['Forum', '論壇', '论坛']) }}</a></td>
    </tr></tbody>
  </table></div>
  <p v-else class="callout">{{ t(['There is no release for this combination.', '這個組合沒有已發布的版本。', '这个组合没有已发布的版本。']) }}</p>
  <p>
    {{ t(['Source code of the 3.0 mod for Forge 1.20.1:', 'Forge 1.20.1 的 3.0 模組原始碼：', 'Forge 1.20.1 的 3.0 模组源码：']) }}
    <a :href="modSource" target="_blank" rel="noopener">GitHub</a>
  </p>

  <h2>{{ t(['Other mods players need', '玩家要另外安裝的模組', '玩家要另外安装的模组']) }}</h2>
  <ul>
    <li><a :href="dependencies.fabricApi" target="_blank" rel="noopener">Fabric API</a>{{ t([': required on Fabric.', '：使用 Fabric 時必須安裝。', '：使用 Fabric 时必须安装。']) }}</li>
    <li><a :href="dependencies.waterMedia" target="_blank" rel="noopener">WaterMedia 2.1.16</a>{{ t([': required to play videos.', '：播放影片時需要。', '：播放视频时需要。']) }}</li>
  </ul>

  <h2>{{ t(['Server plugin', '伺服器插件', '服务器插件']) }}</h2>
  <div class="overflow-x-auto"><table class="compact">
    <thead><tr>
      <th>{{ t(['Version', '版本', '版本']) }}</th><th>Minecraft</th><th>{{ t(['Server', '伺服器核心', '服务器核心']) }}</th>
      <th>{{ t(['Works with mod', '搭配模組', '搭配模组']) }}</th><th>{{ t(['Download', '下載', '下载']) }}</th>
    </tr></thead>
    <tbody><tr v-for="r in pluginReleases" :key="r.version">
      <th scope="row">{{ r.version }}</th><td class="whitespace-nowrap">{{ r.minecraft }}</td><td class="wrap">{{ r.server }}</td><td>{{ r.line }}</td>
      <td><a :href="r.url" target="_blank" rel="noopener">{{ t(['Forum', '論壇', '论坛']) }}</a></td>
    </tr></tbody>
  </table></div>
  <p>{{ t(['On Folia, download the file with Folia in its name.', 'Folia 請下載檔名有 Folia 的檔案。', 'Folia 请下载文件名有 Folia 的文件。']) }}</p>
  <p>{{ t(['Optional plugins:', '選用插件：', '可选插件：']) }} ProtocolLib, ViaVersion, Citizens</p>
  <p>
    {{ t(['The plugin is an API. For GUIs and HUDs you also need add-ons such as', '插件本身是 API，要使用 GUI、HUD 等功能，還要安裝附屬插件，例如', '插件本身是 API，要使用 GUI、HUD 等功能，还要安装附属插件，例如']) }}
    <a :href="resource(12)" target="_blank" rel="noopener">UnrealGUI</a>{{ t([' and ', '、', '、']) }}<a :href="resource(11)" target="_blank" rel="noopener">UnrealHUD</a>{{ t(['.', '。', '。']) }}
    <NuxtLink :to="{ path: '/plugins/unreal_core/UnrealCoreIndex', query: { page: 'UCP_Addons' } }">{{ t(['See all add-ons', '查看所有附屬插件', '查看所有附属插件']) }}</NuxtLink>
  </p>
</template>
