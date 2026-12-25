<script setup lang="ts">
import type { ModuleRow } from '~/components/ModuleDoc.vue'

// 依 UnrealCore 插件 2.0 的 HotSlotModuleData 整理
const rows: ModuleRow[] = [
  { name: 'Width', text: ['Width of the module.', '模塊的寬度。', '模块的宽度。'], example: '20', default: '10' },
  { name: 'Height', text: ['Height of the module.', '模塊的高度。', '模块的高度。'], example: '20', default: '10' },
  { name: 'Image', text: ['Background image. The colour is shown when it is empty.', '背景圖片，沒有設置時顯示顏色。', '背景图片，没有设置时显示颜色。'], example: 'unrealcore:textures/color/green.png', default: 'unrealcore:textures/color/green.png' },
  { name: 'Color', text: ['Background colour. It also tints the image.', '背景顏色，也會影響圖片的顏色。', '背景颜色，也会影响图片的颜色。'], example: 'C6AE98', default: '0xFFFFFF' },
  { name: 'Transparent', text: ['Background transparency. (0~255)', '背景透明度。(0~255)', '背景透明度。(0~255)'], example: '100', default: '255' },
  { name: 'Slot', text: ['Hotbar slot. (1~9)', '快捷欄格子編號。(1~9)', '快捷栏格子编号。(1~9)'], example: '1', default: '1' },
  { name: 'ItemSize', text: ['Item scale.', '物品縮放大小。', '物品缩放大小。'], example: '1', default: '1' },
  { name: 'Use', text: ['Whether the slot can be used.', '是否可以使用。', '是否可以使用。'], example: 'true', default: 'true' },
  { name: 'HoverMargin', text: ['Margin of the hover effect.', '滑鼠滑過效果的邊距。', '鼠标滑过效果的边距。'], example: '1', default: '1' },
  { name: 'HoverColor', text: ['Hover colour.', '滑鼠滑過的顏色。', '鼠标滑过的颜色。'], example: 'FFFFFF', default: '0xffffff' },
  { name: 'HoverTransparent', text: ['Hover transparency. (0~255)', '滑鼠滑過的透明度。(0~255)', '鼠标滑过的透明度。(0~255)'], example: '100', default: '100' },
  { name: 'Select.Image', text: ['Image shown on the selected slot.', '選中這一格時顯示的圖片。', '选中这一格时显示的图片。'], example: 'unrealcore:textures/color/orange.png', default: 'unrealcore:textures/color/orange.png' },
  { name: 'Select.Color', text: ['Colour of the selected slot.', '選中時的顏色。', '选中时的颜色。'], example: 'FFFFFF', default: '#FFFFFF' },
  { name: 'Select.Transparent', text: ['Transparency of the selected slot. (0~255)', '選中時的透明度。(0~255)', '选中时的透明度。(0~255)'], example: '255', default: '0' },
  { name: 'Select.Width', text: ['Width of the selected image.', '選中圖片的寬度。', '选中图片的宽度。'], example: '20', default: '20' },
  { name: 'Select.Height', text: ['Height of the selected image.', '選中圖片的高度。', '选中图片的高度。'], example: '20', default: '20' },
]
const example = `
HotSlotExample:
  Type: HotSlot
  Position: 8
  X: 0
  Y: -2
  Width: 20
  Height: 20
  Slot: 1
  Select:
    Transparent: 255
    Width: 20
    Height: 20
`
</script>

<template>
  <ModuleDoc title="HotSlot" :intro="['Shows one slot of the hotbar on the HUD.', '在 HUD 上顯示快捷欄的一格。', '在 HUD 上显示快捷栏的一格。']" :rows="rows" :example="example" />
</template>
