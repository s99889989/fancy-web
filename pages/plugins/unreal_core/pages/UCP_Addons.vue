<script setup lang="ts">
import { addonGroups, forum, resource } from '~/utils/addons'
const { t } = useLang()
</script>

<template>
  <h1>{{ t(['Add-ons', '附屬插件', '附属插件']) }}</h1>
  <p class="lead">{{ t(['The UnrealCore plugin works as an API. To use GUIs, HUDs and other features, install the add-ons you need. Unless noted, they are for UnrealCore 2.0.', 'UnrealCore 插件本身是 API，要使用 GUI、HUD 等功能，必須安裝對應的附屬插件。沒有特別標示的都是搭配 UnrealCore 2.0。', 'UnrealCore 插件本身是 API，要使用 GUI、HUD 等功能，必须安装对应的附属插件。没有特别标示的都是搭配 UnrealCore 2.0。']) }}</p>
  <p>{{ t(['Everything is on', '全部都在', '全部都在']) }} <a :href="`${forum}/resources`" target="_blank" rel="noopener">UnrealForum</a></p>
  <section v-for="(group, i) in addonGroups" :key="i">
    <h2>{{ t(group.label) }}</h2>
    <div class="overflow-x-auto"><table>
      <thead><tr><th>{{ t(['Name', '名稱', '名称']) }}</th><th>{{ t(['Description', '說明', '说明']) }}</th></tr></thead>
      <tbody><tr v-for="item in group.items" :key="item.id">
        <th scope="row"><a :href="resource(item.id)" target="_blank" rel="noopener">{{ item.name }}</a></th>
        <td>{{ t(item.text) }}<template v-if="item.paid"> {{ t(['(paid)', '（付費）', '（付费）']) }}</template><template v-if="item.author"> {{ t([`(by ${item.author})`, `（作者：${item.author}）`, `（作者：${item.author}）`]) }}</template></td>
      </tr></tbody>
    </table></div>
  </section>
</template>
