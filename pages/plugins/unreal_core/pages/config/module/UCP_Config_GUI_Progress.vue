<script setup lang="ts">
import type { ModuleRow } from '~/components/ModuleDoc.vue'

// 依 UnrealCore 插件 2.0 的 ProgressModuleData 整理
const rows: ModuleRow[] = [
  { name: 'Width', text: ['Width of the module.', '模塊的寬度。', '模块的宽度。'], example: '100', default: '22' },
  { name: 'Height', text: ['Height of the module.', '模塊的高度。', '模块的高度。'], example: '8', default: '12' },
  { name: 'Image', text: ['Background image. The colour is shown when it is empty.', '背景圖片，沒有設置時顯示顏色。', '背景图片，没有设置时显示颜色。'], example: 'hud/bar_air.png', default: '' },
  { name: 'Color', text: ['Background colour. It also tints the image.', '背景顏色，也會影響圖片的顏色。', '背景颜色，也会影响图片的颜色。'], example: 'C6AE98', default: '0xFFFFFF' },
  { name: 'Transparent', text: ['Background transparency. (0~255)', '背景透明度。(0~255)', '背景透明度。(0~255)'], example: '100', default: '255' },
  { name: 'Margin', text: ['Space between the bar and the background.', '進度與底圖的邊距。', '进度与底图的边距。'], example: '1', default: '0' },
  { name: 'ProgressImage', text: ['Image of the filled part.', '進度圖片位址。', '进度图片地址。'], example: 'hud/bar_green.png', default: '' },
  { name: 'ProgressColor', text: ['Colour of the filled part.', '進度顏色。', '进度颜色。'], example: '00FF00', default: '0xFFFFFF' },
  { name: 'ProgressTransparent', text: ['Transparency of the filled part. (0~255)', '進度透明度。(0~255)', '进度透明度。(0~255)'], example: '200', default: '255' },
  { name: 'Progress', text: ['Progress. (0~100)', '進度量。(0~100)', '进度量。(0~100)'], example: '50', default: '0' },
]
const example = `
ProgressExample:
  Type: Progress
  Position: 1
  X: 50
  Y: 10
  Width: 100
  Height: 8
  Image: 'hud/bar_air.png'
  Margin: 1
  ProgressImage: 'hud/bar_green.png'
  Progress: 50
`
</script>

<template>
  <ModuleDoc title="Progress" :intro="['Shows a value from 0 to 100 as a bar.', '以長條顯示 0 到 100 的進度。', '以长条显示 0 到 100 的进度。']" :rows="rows" :example="example" />
</template>
