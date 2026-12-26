<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Location targeters', '定位目標', '定位目标', '位置ターゲット', '위치 대상']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Single-location targeters', '單位置', '单位置', '単一の位置', '단일 위치']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Targets', '目標', '目标', 'ターゲット', '대상']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@LocSelf{VA=Self|true|true|0|0|0;LA=0|0|0;OB=true}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Your location.', '自身位置。', '自身位置。', '自分の位置。', '자신의 위치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@LocTarget{D=5;VA=Self|true|true|0|0|0;LA=0|0|0;OB=true}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['The target\'s location.', '目標位置。', '目标位置。', 'ターゲットの位置。', '대상의 위치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@LocWorld{WorldName=world;LA=0|0|0}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['A location in the world.', '世界位置。', '世界位置。', 'ワールドの位置。', '월드 위치.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-2xl dark:text-white">{{ t(['Single-location add', '單位置增加', '单位置增加', '単一の位置の加算', '단일 위치 추가']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Targets', '目標', '目标', 'ターゲット', '대상']) }}</p>

        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>


      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@LocAdd{VA=Self|true|true|0|0|0;LA=0|0|0;OB=true}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Add coordinates to the original location. (Needs a starting location)', '在原有的位置增加座標量。(必須先有初始座標才有用)', '在原有的位置增加座标量。(必须先有初始座标才有用)', '元の位置に座標を加算します。(初期座標がある場合のみ有効)', '원래 위치에 좌표를 더합니다. (초기 좌표가 있어야 작동합니다)']) }}</p>
        </td>
      </tr>



      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Location secondary attributes', '定位副屬性', '定位副属性', '位置の副属性', '위치 보조 속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base" >{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>
        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>

        <th scope="col" class="px-6 py-3">
          <p class="text-base">{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>

      </tr>
      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">VectorAdd</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">VA</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Add vector coordinates.', '增加向量座標。', '增加向量座标。', 'ベクトル座標を加算します。', '벡터 좌표를 더합니다.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">Self|true|true|0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">LocationAdd</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">LA</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Add coordinates.', '增加座標。', '增加座标。', '座標を加算します。', '좌표를 더합니다.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Distance</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">D</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Distance for finding the target you are looking at when there is no attack target.', '用於無攻擊目標時，轉為觀看目標的距離。', '用于无攻击目标时，转为观看目标的距离。', '攻撃対象がいないときに、見ているターゲットを探す距離。', '공격 대상이 없을 때 바라보는 대상을 찾는 거리.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">OnBlock</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">OB</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Whether the point must be on top of a block.', '定點是否要在方塊上。', '定点是否要在方块上。', '地点をブロックの上にするかどうか。', '지점을 블록 위로 할지 여부.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">WorldName</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">WN</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['World name. (Self is the world you are in)', '世界名稱。(Self自身所在世界)', '世界名称。(Self自身所在世界)', 'ワールド名。(Self は自分がいるワールド)', '월드 이름. (Self는 자신이 있는 월드)']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">Self</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>