<script setup lang="ts">
import { useUnrealCorePluginLanguage } from '~/stores/plugins/unreal_core/useUnrealCorePluginLanguage'
import type { LangText } from '~/composables/useLang'

export interface ModuleRow { name: string; text: LangText; example?: string; default?: string }
defineProps<{ title: string; intro: LangText; rows: ModuleRow[]; example: string }>()
const { t, control } = useLang()
const language = useUnrealCorePluginLanguage()
</script>

<template>
  <h1>{{ title }}</h1>
  <p class="lead">{{ t(intro) }}</p>
  <h2>{{ control.data.attributes.head }}</h2>
  <div class="overflow-x-auto">
    <table>
      <thead><tr>
        <th scope="col">{{ control.data.attributes.attribute }}</th>
        <th scope="col">{{ control.data.attributes.description }}</th>
        <th scope="col">{{ control.data.attributes.example }}</th>
        <th scope="col">{{ control.data.attributes.default }}</th>
      </tr></thead>
      <tbody>
        <tr v-for="row in language.data.gui_config.common" :key="row.attribute">
          <th scope="row">{{ row.attribute }}</th>
          <td><p v-for="line in row.description" :key="line">{{ line }}</p></td>
          <td>{{ row.example }}</td><td>{{ row.default }}</td>
        </tr>
        <tr v-for="row in rows" :key="row.name">
          <th scope="row">{{ row.name }}</th>
          <td>{{ t(row.text) }}</td>
          <td>{{ row.example }}</td><td>{{ row.default }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <h2>{{ control.data.attributes.example }}</h2>
  <pre><code>{{ example.trim() }}</code></pre>
</template>
