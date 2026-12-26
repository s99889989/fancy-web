<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['GUI', '介面', '界面', 'GUI', 'GUI']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['GUI operations.', '介面相關的操作。', '界面相关的操作。', 'GUI 関連の操作。', 'GUI 관련 작업.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ID</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The ID of the item.', '物品的ID。', '物品的ID。', 'アイテムの ID。', '아이템 ID.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">RawSlot</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The slot the item is placed in.', '物品放置的位置。', '物品放置的位置。', 'アイテムを置く位置。', '아이템을 놓을 위치.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">DisplayName</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Item display name.', '物品顯示名稱。', '物品显示名称。', 'アイテムの表示名。', '아이템 표시 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Lore</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The item\'s lore.', '物品的Lore。', '物品的Lore。', 'アイテムの Lore。', '아이템의 Lore.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Unbreakable</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Unbreakable.', '不會損壞。', '不会损坏。', '壊れないようにします。', '부서지지 않게 합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Data</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The damage value of the item.', '物品的損壞值。', '物品的损坏值。', 'アイテムの耐久ダメージ値。', '아이템의 손상 값.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CustomModelData</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The item\'s CustomModelData ID.', '物品的CustomModelDataID。', '物品的CustomModelDataID。', 'アイテムの CustomModelData ID。', '아이템의 CustomModelData ID.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HideItemFlags</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Hide the item\'s flags.', '隱藏物品的Flags。', '隐藏物品的Flags。', 'アイテムの Flags を隠します。', '아이템의 Flags를 숨깁니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HeadValue</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Head value: a player name or a value.', '頭的值，可以填玩家名稱或 value。', '头的值，可以填玩家名称或 value。', '頭の値。プレイヤー名または value を指定します。', '머리 값. 플레이어 이름 또는 value를 넣습니다.']) }} <a href="https://minecraft-heads.com/custom-heads" target="_blank">{{ t(['(Value list)', '(值連結)', '(值链接)', '(値の一覧)', '(값 링크)']) }}</a> {{ t(['A value only works on Paper servers.', '值只能用在paper伺服器。', '值只能用在paper服务器。', 'value は Paper サーバーでのみ使えます。', 'value는 Paper 서버에서만 사용할 수 있습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Move</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether the item can be moved.', '物品是否可以移動。', '物品是否可以移动。', 'アイテムを動かせるかどうか。', '아이템을 옮길 수 있는지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Left</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run on left click. You can list several.', '左鍵點擊會觸發的動作，可以多個。', '左键点击会触发的动作，可以多个。', '左クリックで実行するアクション。複数指定できます。', '왼쪽 클릭 시 실행할 액션. 여러 개를 넣을 수 있습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Right</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run on right click. You can list several.', '右鍵點擊會觸發的動作，可以多個。', '右键点击会触发的动作，可以多个。', '右クリックで実行するアクション。複数指定できます。', '오른쪽 클릭 시 실행할 액션. 여러 개를 넣을 수 있습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Left_Shift</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Shift + left click. (The left click actions also run)', '左鍵+Shift鍵。(也會觸發到左鍵動作)', '左键+Shift键。(也会触发到左键动作)', '左クリック + Shift。(左クリックのアクションも実行されます)', '왼쪽 클릭 + Shift. (왼쪽 클릭 액션도 실행됩니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Right_Shift</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Shift + right click. (The right click actions also run)', '右鍵+Shift鍵。(也會觸發到右鍵動作)', '右键+Shift键。(也会触发到右键动作)', '右クリック + Shift。(右クリックのアクションも実行されます)', '오른쪽 클릭 + Shift. (오른쪽 클릭 액션도 실행됩니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Buttons:
  Novice_FirstAid:
    RawSlot: 20
    Move: false
    Material: 'COAL'
    CustomModelData: 1
    RemoveItemFlags: true
    Name: '§eEmergency treatment(&self_class_skill_FirstAid_max&/5)'
    Lore:
    - '§eUse level : &self_class_skill_FirstAid_now&/&self_class_skill_FirstAid_max&'
    - ''
    - 'Active skills'
    - ''
    - 'Recover itself quickly&self_class_skill_FirstAid_amount&Point health'
    - ''
    - 'Casting distance : 1.0m'
    - 'Skill cooldown : 10.0秒'
    Left:
    - Action[a=up_use_Novice_FirstAid]
    Right:
    - Action[a=down_use_Novice_FirstAid]
    Left_Shift:
    - Action[a=up_level_Novice_FirstAid]
    Right_Shift:
    - Action[a=down_level_Novice_FirstAid]</code>
  </pre>

</template>

<style scoped>

</style>