<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Item', '物品', '物品', 'アイテム', '아이템']) }}</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Item', '動作: 物品', '动作: 物品', 'アクション: アイテム', '액션: 아이템']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Item operations.', '物品相關的操作。', '物品相关的操作。', 'アイテム関連の操作。', '아이템 관련 작업.']) }}</p>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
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
          <p class="text-base dark:text-white">ItemID</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">iid</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The item ID. (Category.Item name)', '物品的ID。(類別.物品名稱)', '物品的ID。(类别.物品名称)', 'アイテムの ID。(カテゴリ.アイテム名)', '아이템 ID. (분류.아이템 이름)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Default</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Amount</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">a</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The number of items.', '物品的數量。', '物品的数量。', 'アイテムの数。', '아이템 수량.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Remove</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">r</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to remove the item.', '是否為移除物品。', '是否为移除物品。', 'アイテムを取り除くかどうか。', '아이템을 제거할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Give the player two of the item.', '給予指定玩家兩個指定物品。', '给予指定玩家两个指定物品。', '指定したプレイヤーに指定アイテムを 2 個与えます。', '지정한 플레이어에게 지정한 아이템 2개를 줍니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Item1:
  Action:
  - Item[ItemID=SkillEffect.Arrow1;a=2]</code>
  </pre>

  <p class="text-2xl dark:text-white pt-5">{{ t(['Remove two of the item from the player.', '移除指定玩家身上的指定兩個物品。', '移除指定玩家身上的指定两个物品。', '指定したプレイヤーから指定アイテムを 2 個取り除きます。', '지정한 플레이어에게서 지정한 아이템 2개를 제거합니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Item2:
  Action:
  - Item[ItemID=SkillEffect.Arrow1;a=2;remove=true]</code>
  </pre>

  <br/><br/><br/>
</template>

<style scoped>

</style>