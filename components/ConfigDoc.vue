<script setup lang="ts">
import { findProduct } from '~/utils/docs'

const props = defineProps<{ product: string; files: Record<string, string> }>()
const { t } = useLang()
const product = findProduct(props.product)
// config.yml 排最前面
const list = Object.entries(props.files)
  .map(([path, text]) => ({ name: path.split(`/configs/${props.product}/`)[1], text: text.trim() }))
  .sort((a, b) => Number(b.name === 'config.yml') - Number(a.name === 'config.yml') || a.name.localeCompare(b.name))
</script>

<template>
  <h1>{{ t(['Configuration', '設定檔', '配置文件']) }}</h1>
  <p>
    {{ t(['Default files created in', '以下是預設設定檔，位於', '以下是默认配置文件，位于']) }} <code>plugins/{{ product.name }}/</code>
  </p>
  <p>
    {{ t(['After editing a file, run', '修改後執行', '修改后执行']) }} <code>/{{ product.alias }} reload</code>
  </p>
  <section v-for="file in list" :key="file.name">
    <h2>{{ file.name }}</h2>
    <pre><code>{{ file.text }}</code></pre>
  </section>
</template>
