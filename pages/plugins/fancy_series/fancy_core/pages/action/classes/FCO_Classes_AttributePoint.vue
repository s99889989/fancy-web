<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">AttributePoint</p>
  <p class="text-2xl text-red-500">{{ t(['Action: AttributePoint', '動作: 屬性點', '动作: 属性点', 'アクション: ステータスポイント', '액션: 능력치 포인트']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Change attribute points.', '屬性點的修改。', '属性点的修改。', 'ステータスポイントを変更します。', '능력치 포인트를 변경합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['A character statistic. Put its placeholder in the Damage action to increase skill damage.', '人物的一項統計屬性，可以把此屬性的佔位符放到Damage動作，來增加技能攻擊。', '人物的一项统计属性，可以把此属性的占位符放到Damage动作，来增加技能攻击。', 'キャラクターの統計ステータスです。このプレースホルダーを Damage アクションに入れるとスキル攻撃を強化できます。', '캐릭터의 통계 능력치입니다. 이 플레이스홀더를 Damage 액션에 넣어 스킬 공격을 높일 수 있습니다.']) }}</p>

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
          <p class="text-base dark:text-white">Type</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The type of points.', '點數的類型。', '点数的类型。', 'ポイントの種類。', '포인트 종류.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Amount</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The amount.', '量。', '量。', '量。', '양.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>


      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">AttributePoint1:
  Action:
  - AttributePoint[type=Str;amount=1]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>