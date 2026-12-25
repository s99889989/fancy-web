<script setup lang="ts">
import { commands } from '~/utils/commands'
import { findProduct } from '~/utils/docs'

const props = defineProps<{ product: string }>()
const { t } = useLang()
const product = findProduct(props.product)
const rows = commands[props.product]
const who = { op: ['OP or console', 'OP 或控制台', 'OP 或控制台'], player: ['All players', '所有玩家', '所有玩家'], all: ['Everyone', '所有人', '所有人'] } as const
</script>

<template>
  <h1>{{ t(['Commands', '指令', '指令']) }}</h1>
  <p v-if="product.alias">
    {{ t(['Every command can be shortened to', '所有指令都可以縮寫成', '所有指令都可以缩写成']) }} <code>/{{ product.alias }}</code>
  </p>
  <div class="overflow-x-auto">
    <table>
      <thead><tr>
        <th scope="col">{{ t(['Command', '指令', '指令']) }}</th>
        <th scope="col">{{ t(['Description', '描述', '描述']) }}</th>
        <th scope="col">{{ t(['Who can use it', '使用對象', '使用对象']) }}</th>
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
