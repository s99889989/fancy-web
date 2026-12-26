<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Item', '物品', '物品', 'アイテム', '아이템']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Item', '物品', '物品', 'アイテム', '아이템']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Item operations.', '物品相關的操作。', '物品相关的操作。', 'アイテム関連の操作。', '아이템 관련 작업.']) }}</p>

  <p class="text-3xl dark:text-white mt-10">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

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
          <p class="text-base dark:text-white">Material</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The item\'s material.', '物品使用的材質。', '物品使用的材质。', 'アイテムの素材。', '아이템의 재질.']) }}</p>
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
          <p class="text-base dark:text-white">Enchantments</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Enchantments.', '附魔。', '附魔。', 'エンチャント。', '마법 부여.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Attributes</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add attributes. (Attribute names) (Equipment slots)', '增加屬性。 ( 屬性名稱連結 ) ( 屬性部位 )', '增加属性。 ( 属性名称链接 ) ( 属性部位 )', '属性を増やします。(属性名の一覧)(装備スロット)', '속성을 추가합니다. (속성 이름 링크) (장비 슬롯)']) }}</p>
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
          <p class="text-base dark:text-white">ItemFlags</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Hide the item\'s flags.', '隱藏物品的Flags。', '隐藏物品的Flags。', 'アイテムの Flags を隠します。', '아이템의 Flags를 숨깁니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HeadValue</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Head value. (A player name or a value) (Value list)', '頭的值(分為玩家名稱和value) ( 值連結 )', '头的值(分为玩家名称和value) ( 值链接 )', '頭の値(プレイヤー名または value)(値の一覧)', '머리 값(플레이어 이름 또는 value) (값 링크)']) }}</p>
          <p class="text-base dark:text-white">{{ t(['A value only works on Paper servers.', '值只能用在paper伺服器。', '值只能用在paper服务器。', 'value は Paper サーバーでのみ使えます。', 'value는 Paper 서버에서만 사용할 수 있습니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Action</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The actions the item uses.', '物品要使用的動作。', '物品要使用的动作。', 'アイテムが使うアクション。', '아이템이 사용할 액션.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CoolDown</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Cooldown for left and right click.', '物品左右鍵CoolDown。', '物品左右键CoolDown。', '左右クリックのクールダウン。', '좌우 클릭 쿨다운.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CustomAttrs</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Custom attributes.', '自訂屬性。', '自定义属性。', 'カスタム属性。', '사용자 지정 속성.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">DisableAttack</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Disable click attacks.', '禁止點擊攻擊。', '禁止点击攻击。', 'クリック攻撃を禁止します。', '클릭 공격을 금지합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl dark:text-white mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Test_item:
  Material: 'PLAYER_HEAD' #Wooden_Sword
  Data: 0
  CustomModelData: 0
  HideItemFlags: false
  Unbreakable: true
  DisplayName: '{#f8dd5c}s{#a7882c}w{#420303}o{#f77fbe}rd' #
  HeadValue: 'zAnnalein_'
  Lore:
  - ''
  - '{#a8af8e}T{#ba0101}e{#b06608}s{#b3c110}t'
  CustomAttrs:
  - '§7武器類型 : 武器-弓'
  - '§7物理攻擊 : 10'
  - '§7暴擊率% : 30'
  Enchantments:
  - DAMAGE_ALL:5
  - KNOCKBACK:2
  - FIRE_ASPECT:2
  Attributes:
  - HAND:GENERIC_ATTACK_DAMAGE:ADD_NUMBER:10
  DisableAttack: true
  CoolDown:
    LeftClick: '&self_attr_Attack_Speed_Core&'
  Action:
  - null:Action[Action=Archer_Shooting] ~LeftClickAir
  - null:Action[Action=Archer_Shooting] ~LeftClickBlock</code>
  </pre>

  <br/>
  <br/>
  <br/>

</template>

<style scoped>

</style>