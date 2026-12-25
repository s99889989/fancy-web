<script setup lang="ts">
import type { LangText } from '~/composables/useLang'

const { t } = useLang()
interface EventRow { name: string; text: LangText; data: string }
const e = (name: string, en: string, tw: string, cn: string, data: string): EventRow => ({ name, text: [en, tw, cn], data })

// 依 UnrealCore 插件 2.0 原始碼整理
const groups: { label: LangText; note?: LangText; rows: EventRow[] }[] = [
  { label: ['Connection', '連線', '连接'], rows: [
    e('PlayerConnectionSuccessfulEvent', 'The client mod connected.', '玩家的模組連線成功。', '玩家的模组连接成功。', 'minecraftVersion, modVersion, language'),
    e('PlayerConnectionDisconnectionEvent', 'The client mod disconnected.', '玩家的模組斷線。', '玩家的模组断开连接。', 'player'),
  ] },
  { label: 'GUI', rows: [
    e('PlayerGUIOpenEvent', 'A GUI was opened.', '打開介面。', '打开界面。', 'guiName'),
    e('PlayerGUICloseEvent', 'A GUI was closed.', '關閉介面。', '关闭界面。', 'guiName'),
    e('PlayerOpenChestEvent', 'A chest was opened.', '打開箱子。', '打开箱子。', 'title'),
  ] },
  { label: ['Modules', '模塊', '模块'], rows: [
    e('PlayerButtonEvent', 'A Button was clicked.', '點擊按鈕。', '点击按钮。', 'guiName, moduleID, button, action'),
    e('PlayerCheckEvent', 'A Check was toggled.', '點擊勾選框。', '点击勾选框。', 'guiName, moduleID, button, action, check'),
    e('PlayerRangeEvent', 'A Range changed.', '範圍選擇器改變。', '范围选择器改变。', 'guiName, moduleID, button, action, option'),
    e('PlayerSelectEvent', 'A Select option was chosen.', '選擇選項。', '选择选项。', 'guiName, moduleID, button, action, option'),
    e('PlayerSlotEvent', 'A Slot was clicked.', '點擊物品欄。', '点击物品栏。', 'guiName, moduleID, button, action, guiType, chestSize, slotID'),
    e('PlayerHoverEvent', 'The mouse entered or left a module.', '滑鼠進入或離開模塊。', '鼠标进入或离开模块。', 'guiName, moduleID, hoverType, haveItem'),
    e('PlayerInputEvent', 'Text was typed in an Input.', '在輸入框輸入文字。', '在输入框输入文字。', 'guiName, moduleID, key, text, finish, channel'),
    e('PlayerArealInputEvent', 'Text was typed in an AreaInput.', '在多行輸入框輸入文字。', '在多行输入框输入文字。', 'guiName, moduleID'),
    e('PlayerChatInputEvent', 'Text was typed in a ChatInput.', '在聊天輸入框輸入文字。', '在聊天输入框输入文字。', 'guiName, moduleID, key, text, finish, channel'),
    e('PlayerCustomChatEvent', 'A chat message was sent to a channel.', '在頻道發送聊天訊息。', '在频道发送聊天消息。', 'channel, message'),
  ] },
  { label: ['Keyboard and mouse', '鍵盤與滑鼠', '键盘与鼠标'], note: ['Mouse and window events only fire while a custom GUI is open.', '滑鼠與視窗事件只在打開自訂 GUI 時觸發。', '鼠标与窗口事件只在打开自定义 GUI 时触发。'], rows: [
    e('PlayerKeyBoardEvent', 'A key was pressed, held or released.', '按下、按住或放開按鍵。', '按下、按住或松开按键。', 'keyID, keyAction, keyName, inputNow, guiOpen'),
    e('PlayerKeyMappingEvent', 'A Minecraft key binding was used.', '使用 Minecraft 按鍵綁定。', '使用 Minecraft 按键绑定。', 'keyMapKey, keyID, keyboardKeyType'),
    e('PlayerMouseClickEvent', 'The mouse was clicked.', '點擊滑鼠。', '点击鼠标。', 'button, action, x, y'),
    e('PlayerMouseMoveEvent', 'The mouse moved.', '移動滑鼠。', '移动鼠标。', 'x, y'),
    e('PlayerMouseScrollEvent', 'The wheel was scrolled. Up is 1, down is -1.', '使用滾輪，往上是 1，往下是 -1。', '使用滚轮，往上是 1，往下是 -1。', 'scroll, x, y'),
    e('PlayerWindowReSizeEvent', 'The game window was resized.', '遊戲視窗大小改變。', '游戏窗口大小改变。', 'width, height, scaledWidth, scaledHeight, scale'),
  ] },
  { label: ['Resource pack', '資源包', '资源包'], rows: [
    e('PlayerResourcePackEvent', 'Status of a resource pack.', '資源包狀態。', '资源包状态。', 'resourceStatus, resourceName'),
    e('PlayerResourcePackStatusEvent', 'The status of a resource pack changed.', '資源包狀態改變。', '资源包状态改变。', 'resourceStatus, resourceName'),
    e('PlayerResourceLoadCompletedEvent', 'Resources finished loading.', '資源載入完成。', '资源加载完成。', 'player'),
    e('PlayerLoadResourceFailEvent', 'A resource failed to load.', '資源載入失敗。', '资源加载失败。', 'loadResourceFailBeen'),
  ] },
]
const values: { name: string; text: LangText }[] = [
  { name: 'button', text: ['0 left, 1 right, 2 wheel', '0 左鍵、1 右鍵、2 滾輪', '0 左键、1 右键、2 滚轮'] },
  { name: 'action', text: ['0 release, 1 press', '0 放開、1 按下', '0 松开、1 按下'] },
  { name: 'keyAction', text: ['0 release, 1 press, 2 hold', '0 放開、1 按下、2 按住', '0 松开、1 按下、2 按住'] },
]
</script>

<template>
  <h1>{{ t(['Events', '事件', '事件']) }}</h1>
  <p class="lead">{{ t(['Bukkit events fired by the UnrealCore 2.0 plugin. Every event also has the player.', 'UnrealCore 插件 2.0 提供的 Bukkit 事件。每個事件都能取得玩家 player。', 'UnrealCore 插件 2.0 提供的 Bukkit 事件。每个事件都能取得玩家 player。']) }}</p>
  <section v-for="(group, i) in groups" :key="i">
    <h2>{{ t(group.label) }}</h2>
    <p v-if="group.note">{{ t(group.note) }}</p>
    <div class="overflow-x-auto"><table>
      <thead><tr><th>{{ t(['Event', '事件', '事件']) }}</th><th>{{ t(['Description', '說明', '说明']) }}</th><th>{{ t(['Data', '資料', '数据']) }}</th></tr></thead>
      <tbody><tr v-for="row in group.rows" :key="row.name"><td><code>{{ row.name }}</code></td><td>{{ t(row.text) }}</td><td>{{ row.data }}</td></tr></tbody>
    </table></div>
  </section>
  <h2>{{ t(['Values', '數值對照', '数值对照']) }}</h2>
  <ul><li v-for="v in values" :key="v.name"><code>{{ v.name }}</code> {{ t(v.text) }}</li></ul>
</template>
