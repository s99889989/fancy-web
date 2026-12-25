<script setup lang="ts">
import type { ModuleRow } from '~/components/ModuleDoc.vue'

// 依 UnrealCore 插件 2.0 的 ChatDisplayModuleData 整理
const rows: ModuleRow[] = [
  { name: 'Width', text: ['Width of the module.', '模塊的寬度。', '模块的宽度。'], example: '150', default: '150' },
  { name: 'Height', text: ['Height of the module.', '模塊的高度。', '模块的高度。'], example: '100', default: '100' },
  { name: 'Image', text: ['Background image. The colour is shown when it is empty.', '背景圖片，沒有設置時顯示顏色。', '背景图片，没有设置时显示颜色。'], example: 'gui/background/background_2.png', default: '' },
  { name: 'Color', text: ['Background colour. It also tints the image.', '背景顏色，也會影響圖片的顏色。', '背景颜色，也会影响图片的颜色。'], example: 'C6AE98', default: '0xFFFFFF' },
  { name: 'Transparent', text: ['Background transparency. (0~255)', '背景透明度。(0~255)', '背景透明度。(0~255)'], example: '100', default: '255' },
  { name: 'Channel', text: ['Chat channel name.', '聊天頻道名稱。', '聊天频道名称。'], example: 'world', default: 'default' },
  { name: 'Font', text: ['Font to use.', '使用的字形。', '使用的字体。'], example: '', default: '0' },
]
const example = `
ChatDisplayExample:
  Type: ChatDisplay
  Position: 7
  X: 5
  Y: -30
  Width: 150
  Height: 100
  Transparent: 100
  Channel: default
`
</script>

<template>
  <ModuleDoc title="ChatDisplay" :intro="['Shows the messages of a chat channel.', '顯示聊天頻道的訊息。', '显示聊天频道的消息。']" :rows="rows" :example="example" />
</template>
