<script setup lang="ts">
import type { ModuleRow } from '~/components/ModuleDoc.vue'

// 依 UnrealCore 插件 2.0 的 ChatInputModuleData 整理
const rows: ModuleRow[] = [
  { name: 'Width', text: ['Width of the module.', '模塊的寬度。', '模块的宽度。'], example: '150', default: '100' },
  { name: 'Height', text: ['Height of the module.', '模塊的高度。', '模块的高度。'], example: '20', default: '20' },
  { name: 'Image', text: ['Background image. The colour is shown when it is empty.', '背景圖片，沒有設置時顯示顏色。', '背景图片，没有设置时显示颜色。'], example: 'gui/background/background_2.png', default: '' },
  { name: 'Color', text: ['Background colour. It also tints the image.', '背景顏色，也會影響圖片的顏色。', '背景颜色，也会影响图片的颜色。'], example: 'C6AE98', default: '0xFFFFFF' },
  { name: 'Transparent', text: ['Background transparency. (0~255)', '背景透明度。(0~255)', '背景透明度。(0~255)'], example: '100', default: '255' },
  { name: 'Text', text: ['Initial text.', '預先填入的內容。', '预先填入的内容。'], example: '', default: '' },
  { name: 'TextColor', text: ['Text colour.', '文字顏色。', '文字颜色。'], example: 'FFFFFF', default: '0xffffff' },
  { name: 'TextSize', text: ['Text scale.', '文字縮放大小。', '文字缩放大小。'], example: '1', default: '1' },
  { name: 'TextMaxLength', text: ['Maximum number of characters.', '最多可輸入的字數。', '最多可输入的字数。'], example: '256', default: '256' },
  { name: 'InputStart', text: ['Adjusts where the text starts.', '調整文字開始的位置。', '调整文字开始的位置。'], example: '1', default: '1' },
  { name: 'InputEnd', text: ['Adjusts where the text ends.', '調整文字結束的位置。', '调整文字结束的位置。'], example: '1', default: '1' },
  { name: 'Input', text: ['Whether typing is active.', '是否正在輸入。', '是否正在输入。'], example: 'true', default: 'true' },
  { name: 'Font', text: ['Font to use.', '使用的字形。', '使用的字体。'], example: '', default: '' },
  { name: 'Channel', text: ['Chat channel name.', '聊天頻道名稱。', '聊天频道名称。'], example: 'world', default: 'default' },
]
const example = `
ChatInputExample:
  Type: ChatInput
  Position: 7
  X: 5
  Y: -5
  Width: 150
  Height: 20
  TextMaxLength: 256
  Channel: default
`
</script>

<template>
  <ModuleDoc title="ChatInput" :intro="['Text field that sends messages to a chat channel.', '把訊息發送到聊天頻道的輸入框。', '把消息发送到聊天频道的输入框。']" :rows="rows" :example="example" />
</template>
