<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Teleport</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Teleport', '動作: 瞬間移動', '动作: 瞬间移动', 'アクション: テレポート', '액션: 순간이동']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Teleport to the specified location.', '瞬間移動到指定的位置。', '瞬间移动到指定的位置。', '指定した位置へ瞬間移動します。', '지정한 위치로 순간이동합니다.']) }}</p>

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
          <p class="text-base dark:text-white">LocAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">la</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add coordinates to the target\'s location.', '對目標增加座標量。', '对目标增加座标量。', '対象の位置に座標を加算します。', '대상 위치에 좌표를 더합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">VectorAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">va</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Offset settings. In order: vector reference (Self, Target), add the reference target\'s pitch, add the reference target\'s yaw, pitch, yaw.', '偏移設定，分別是向量以目標還是自身(Self,Target)、是否加上基準目標仰角、是否加上基準目標面相角、仰角、面相角。', '偏移设置，分别是向量以目标还是自身(Self,Target)、是否加上基准目标仰角、是否加上基准目标面相角、仰角、面相角。', 'オフセット設定。順に、ベクトルの基準を対象にするか自分にするか(Self、Target)、基準ターゲットのピッチを加えるか、ヨーを加えるか、ピッチ、ヨー。', '오프셋 설정. 순서대로 벡터 기준(Self, Target), 기준 대상의 피치 추가 여부, 요(Yaw) 추가 여부, 피치, 요(Yaw)입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">self|true|true|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OnBlock</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ob</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether it must be on top of a block.', '是否要在方塊上。', '是否要在方块上。', 'ブロックの上に配置するかどうか。', '블록 위에 둘지 여부.']) }}</p>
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
    <code class="dark:text-white">TeleportEXP:
  Action:
  - teleport[LocTarget=target;LocAdd=0|2|0;Angle=0;Distance=5]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>