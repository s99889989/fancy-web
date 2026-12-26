<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Entity targeters', '實體', '实体', 'エンティティ', '엔티티']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Single-entity targeters', '單目標', '单目标', '単体ターゲット', '단일 대상']) }}</p>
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
          <p class="text-base">@Self</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Yourself.', '自身。', '自身。', '自分。', '자신.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@Target{D=5;F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['The target. (The target of the attack, or the one you are looking at within distance D)', '目標。(攻擊的目標，如果沒有攻擊目標就以D距離的目視目標為目標)', '目标。(攻击的目标，如果没有攻击目标就以D距离的目视目标为目标)', 'ターゲット。(攻撃の対象。いない場合は距離 D 以内で見ている対象)', '대상. (공격 대상이며, 없으면 거리 D 안에서 바라보는 대상)']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Multi-entity targeters', '多目標', '多目标', '複数ターゲット', '다중 대상']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['None of the targets below include yourself.', '以下目標都不包括自己。', '以下目标都不包括自己。', '以下のターゲットに自分は含まれません。', '아래 대상에는 자신이 포함되지 않습니다.']) }}</p>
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
          <p class="text-base">@SelfRadius{R=2;F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Radius around yourself.', '自身圓半徑。', '自身圆半径。', '自分を中心とした円の半径。', '자신을 중심으로 한 원의 반지름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@TargetRadius{R=2;F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Radius around the target.', '目標圓半徑。', '目标圆半径。', 'ターゲットを中心とした円の半径。', '대상을 중심으로 한 원의 반지름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@SelfLine{R=2;F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Targets in a straight line in front of you.', '自身面向直線上的目標。', '自身面向直线上的目标。', '自分の正面の直線上にいるターゲット。', '자신이 바라보는 직선 위의 대상.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@SelfInWorld{F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['All living entities in your world.', '針對自己所在世界中的所有生命實體。', '针对自己所在世界中的所有生命实体。', '自分がいるワールドのすべての生物。', '자신이 있는 월드의 모든 살아 있는 엔티티.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">@Server{F=Monster}</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['All living entities on the server.', '伺服器上的所有生命實體。', '服务器上的所有生命实体。', 'サーバー上のすべての生物。', '서버의 모든 살아 있는 엔티티.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Entity secondary attributes', '實體副屬性', '实体副属性', 'エンティティの副属性', '엔티티 보조 속성']) }}</p>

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
          <p class="text-base">Distance</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">d</p>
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
          <p class="text-base">Filters</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">f</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Used to filter targets.', '用於篩選目標。', '用于筛选目标。', 'ターゲットを絞り込みます。', '대상을 걸러냅니다.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>

      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base">Radius</p>
        </th>

        <td class="px-6 py-4">
          <p class="text-base">r</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">{{ t(['Selection distance for multiple targets.', '用於多目標時的選擇距離。', '用于多目标时的选择距离。', '複数ターゲットの選択距離。', '다중 대상일 때의 선택 거리.']) }}</p>
        </td>

        <td class="px-6 py-4">
          <p class="text-base">2</p>
        </td>

      </tr>

      </tbody>
    </table>
  </div>

  <br/>

</template>

<style scoped>

</style>