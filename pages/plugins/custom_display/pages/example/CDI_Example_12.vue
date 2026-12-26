<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Open a GUI and do things in it.', '打開GUI並做一些操作。', '打开GUI并做一些操作。', 'GUI を開いて操作します。', 'GUI를 열고 작업을 수행합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Open a GUI with a command.', '用指令觸發，打開GUI。', '用指令触发，打开GUI。', 'コマンドで GUI を開きます。', '명령어로 GUI를 엽니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=OpenExpGui] ~onCommand</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Check that the command is /cd cast expgui and open a 9-slot GUI.', '判斷指令為/cd cast expgui，並打開9格的介面。', '判断指令为/cd cast expgui，并打开9格的界面。', 'コマンドが /cd cast expgui かどうかを判定し、9 マスの GUI を開きます。', '명령어가 /cd cast expgui인지 판단하고 9칸 GUI를 엽니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">OpenExpGui:
  Action:
  - Break[ConditionType=Equals;ConditionContent=&self_class_command&~expgui]
  - Inventory[fc=close]
  - Inventory[fc=gui;GuiID=Example]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#最後使用的/cd cast ??指令內容
#The last used /cd cast ?? command content
gui_command:
  message:
  - content[&lt;cd_self_player_cast_command>]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">GUI:</p>
  <p class="text-2xl dark:text-white">{{ t(['Show some of your information. Left click to show an emoji above the head (example 8).', '顯示個人一些資訊，和左鍵點擊後頭上顯示表情符號(範例8)。', '显示个人一些信息，和左键点击后头上显示表情符号(示例8)。', '自分の情報を表示し、左クリックすると頭上に絵文字を表示します(例 8)。', '개인 정보를 표시하고, 왼쪽 클릭하면 머리 위에 이모티콘을 표시합니다(예시 8).']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Title: 'Basic character status'

Sort:
- 'Stats.ClassTable.DefaultClass.3.4.5.6.7.Class_Default|Close'
#- '9.10.11.12.13.14.15.16.17'
#- '18.19.20.21.22.23.24.25.26'
#- '27.28.29.30.31.32.33.34.35'
#- '36.37.38.39.40.41.42.43.44'
#- '45.46.47.48.49.50.51.52.53'
#
Buttons:

  Stats:
    Move: false
    Material: 'PLAYER_HEAD'
    HeadValue: '&gui_self_name&'
    CustomModelData: 0
    RemoveItemFlags: true
    Name: '{#f77703}&gui_self_name&'
    Lore:
    - ''
    - '{#f75703}Health: &gui_self_base_nowhealth&/&gui_self_base_maxhealth&'

  ClassTable:
    Move: false
    Material: 'COAL'
    CustomModelData: 300
    RemoveItemFlags: true
    Name: '§eClass list'
    Lore:
    - ''
    - '§e點擊打開職業列表'
    - '§eClick to open the class list'
    Left:
    - Action[a=Open_Gui_Class_Table_Example]

  DefaultClass:
    Move: false
    Material: 'COAL'
    CustomModelData: 0
    RemoveItemFlags: true
    Name: '§eDefault class'
    Lore:
    - ''
    - '§e轉為預設職業'
    - '§eSwitch to the default profession.'
    Left:
    - Action[a=rebirth_Class]</code>
  </pre>

</template>

<style scoped>

</style>