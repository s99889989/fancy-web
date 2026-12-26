<script setup lang="ts">
import { commands } from '~/utils/commands'
import { findProduct } from '~/utils/docs'

const props = defineProps<{ product: string }>()
const { t } = useLang()
const product = findProduct(props.product)
const rows = commands[props.product]
const who = { op: ['OP or console', 'OP 或控制台', 'OP 或控制台', 'OP またはコンソール', 'OP 또는 콘솔'], player: ['All players', '所有玩家', '所有玩家', 'すべてのプレイヤー', '모든 플레이어'], all: ['Everyone', '所有人', '所有人', '全員', '모두'] } as const
</script>

<template>
  <h1>{{ t(['Commands', '指令', '指令', 'コマンド', '명령어']) }}</h1>
  <p v-if="product.alias">
    {{ t(['Every command can be shortened to', '所有指令都可以縮寫成', '所有指令都可以缩写成', 'すべてのコマンドは次のように省略できます：', '모든 명령어는 다음과 같이 줄여 쓸 수 있습니다:']) }} <code>/{{ product.alias }}</code>
  </p>
  <div class="overflow-x-auto">
    <table>
      <thead><tr>
        <th scope="col">{{ t(['Command', '指令', '指令', 'コマンド', '명령어']) }}</th>
        <th scope="col">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</th>
        <th scope="col">{{ t(['Who can use it', '使用對象', '使用对象', '使用できる人', '사용 대상']) }}</th>
      </tr></thead>
      <tbody>
        <tr v-for="row in rows" :key="row.usage">
          <td><code>{{ row.usage }}</code></td>
          <td>{{ t(row.text) }}</td>
          <td class="whitespace-nowrap">{{ t([...who[row.who]]) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
