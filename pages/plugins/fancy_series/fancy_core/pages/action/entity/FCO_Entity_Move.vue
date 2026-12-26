<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Move</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Move', '動作: 移動', '动作: 移动', 'アクション: 移動', '액션: 이동']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Move the target the specified distance.', '使目標移動指定的距離。', '使目标移动指定的距离。', '対象を指定した距離だけ移動させます。', '대상을 지정한 거리만큼 이동시킵니다.']) }}</p>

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
          <p class="text-base dark:text-white">DirectionAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">da</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add coordinates by vector. In order: reference target (Self, Target, Selfaway, Targetaway), add the reference target\'s pitch, add the reference target\'s yaw, pitch, yaw, distance, height.', '向量增加座標，分別是基準目標(Self、Target、Selfaway、Targetaway)、是否加上基準目標仰角、是否加上基準目標面相角、仰角、面相角、距離、高度。', '向量增加座标，分别是基准目标(Self、Target、Selfaway、Targetaway)、是否加上基准目标仰角、是否加上基准目标面相角、仰角、面相角、距离、高度。', 'ベクトルで座標を加算します。順に、基準ターゲット(Self、Target、Selfaway、Targetaway)、基準ターゲットのピッチを加えるか、基準ターゲットのヨーを加えるか、ピッチ、ヨー、距離、高さ。', '벡터로 좌표를 더합니다. 순서대로 기준 대상(Self, Target, Selfaway, Targetaway), 기준 대상의 피치 추가 여부, 기준 대상의 요(Yaw) 추가 여부, 피치, 요(Yaw), 거리, 높이입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Self|true|true|0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">awayHight</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ah</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Reverse height.', '反向高度。', '反向高度。', '逆方向の高さ。', '반대 방향 높이.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>


      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Throw the target in the direction opposite to where you are facing.', '把目標以面對自己的反方向拋出去。', '把目标以面对自己的反方向抛出去。', '対象を自分の向きと反対方向へ投げ飛ばします。', '대상을 자신이 바라보는 반대 방향으로 던집니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Move1:
  Action:
  - Move[da=SelfAway|false|false|0|0|1;ah=1] @Target{D=5}</code>
  </pre>

  <br/>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Move2:
  Action:
  - Move[da=Self|false|false|90|0|1] @Target{D=5}</code>
  </pre>

  <br/><br/><br/>
</template>

<style scoped>

</style>