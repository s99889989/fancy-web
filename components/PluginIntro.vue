<script setup lang="ts">
import { findProduct } from '~/utils/docs'

const props = defineProps<{ product: string }>()
const { t } = useLang()
const product = findProduct(props.product)
const core = findProduct('fancy_core')
const optional = computed(() => (product.requires ?? []).filter(n => n !== 'FancyCore'))
</script>

<template>
  <h1>{{ product.name }}</h1>
  <p class="lead">{{ t(product.summary) }}</p>
  <slot />

  <h2>{{ t(['Required and supported plugins', '相依插件', '依赖插件', '必要・対応プラグイン', '필수 및 지원 플러그인']) }}</h2>
  <ul>
    <li v-if="product.requires?.includes('FancyCore')">
      <NuxtLink :to="core.path">FancyCore</NuxtLink> {{ t(['(core of the series, install it first)', '（系列核心，請先安裝）', '（系列核心，请先安装）', '（シリーズのコア。先にインストールしてください）', '(시리즈의 핵심, 먼저 설치하세요)']) }}
    </li>
    <li v-for="name in optional" :key="name">{{ name }} {{ t(['(optional)', '（選用）', '（可选）', '（任意）', '(선택)']) }}</li>
  </ul>

  <h2>{{ t(['Installation', '安裝方式', '安装方式', 'インストール', '설치 방법']) }}</h2>
  <ol>
    <li>
      {{ t(['Download the jar from', '從這裡下載 jar：', '从这里下载 jar：', 'jar のダウンロード先：', 'jar 다운로드:']) }}
      <a :href="product.link!.url" target="_blank" rel="noopener">{{ product.link!.label }}</a>
    </li>
    <li>{{ t(['Put it in the server plugins folder and restart the server.', '放進伺服器的 plugins 資料夾，然後重新啟動伺服器。', '放进服务器的 plugins 文件夹，然后重新启动服务器。', 'サーバーの plugins フォルダーに入れて、サーバーを再起動します。', '서버의 plugins 폴더에 넣고 서버를 다시 시작합니다.']) }}</li>
    <li>{{ t(['Edit the files in', '修改設定檔：', '修改配置文件：', '設定ファイルを編集：', '설정 파일 수정:']) }} <code>plugins/{{ product.name }}/</code></li>
    <li>{{ t(['Apply the changes with', '套用修改：', '应用修改：', '変更を適用：', '변경 사항 적용:']) }} <code>/{{ product.alias }} reload</code></li>
  </ol>
</template>
