<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">FloatMessage</p>
  <p class="text-2xl text-red-500">{{ t(['Action: FloatMessage', '動作: 全息顯示', '动作: 全息显示', 'アクション: ホログラム', '액션: 홀로그램']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Control holograms.', '全息顯示的操控。', '全息显示的操控。', 'ホログラムを操作します。', '홀로그램을 다룹니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/action/location/hologram.png" alt="">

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
          <p class="text-base dark:text-white">Mark</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">mk</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Hologram label. (For using several holograms in the same action)', '全息圖標記。(在同個動作下使用多個全息圖時使用)', '全息图标记。(在同个动作下使用多个全息图时使用)', 'ホログラムのラベル。(同じアクションで複数のホログラムを使う場合に使用)', '홀로그램 라벨. (같은 액션에서 여러 홀로그램을 쓸 때 사용)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Message</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add content to the hologram.', '全息圖增加內容。', '全息图增加内容。', 'ホログラムに内容を追加します。', '홀로그램에 내용을 추가합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">RemoveMessage</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">rm</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Delete the specified line. (Counted from the top, starting at 1)', '刪除指定行數內容。(從上往下數1到...)', '删除指定行数内容。(从上往下数1到...)', '指定した行を削除します。(上から 1 で数えます)', '지정한 줄을 삭제합니다. (위에서부터 1로 셉니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ChangeMessage</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">cm</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Change the specified line. Nothing happens if the content is the same.', '改變指定行數內容，如果內容相同就不修改。', '改变指定行数内容，如果内容相同就不修改。', '指定した行の内容を変更します。同じ内容なら変更しません。', '지정한 줄의 내용을 바꿉니다. 내용이 같으면 바꾸지 않습니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['(Counted from the top, starting at 1)', '(從上往下數1到...)', '(从上往下数1到...)', '(上から 1 で数えます)', '(위에서부터 1로 셉니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Teleport</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">tp</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to move the hologram.', '是否移動全息圖。', '是否移动全息图。', 'ホログラムを移動するかどうか。', '홀로그램을 이동할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ItemID</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">IID</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add a floating item to the hologram.', '全息圖增加懸浮物品顯示。', '全息图增加悬浮物品显示。', 'ホログラムに浮遊アイテムを追加します。', '홀로그램에 떠 있는 아이템을 추가합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Delete</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">d</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Delete the hologram.', '刪除全息圖。', '删除全息图。', 'ホログラムを削除します。', '홀로그램을 삭제합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">AttackDisplayUp:
  Action:
  - Loop[onStart=AttackDisplayUp-Start;onTime=AttackDisplayUp-Time;onEnd=AttackDisplayUp-End;period=3;duration=20]
AttackDisplayUp-Start:
  Action:
  - FloatMessage[m=&attack_number&] @LocTarget{LA=0|&attack_number_height&|0}
AttackDisplayUp-Time:
  Action:
  - FloatMessage[teleport=true] @LocAdd{LA=0|0.1|0}
AttackDisplayUp-End:
  Action:
  - FloatMessage[delete=true]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>