<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Guise</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Guise', '動作: 偽裝', '动作: 伪装', 'アクション: 偽装', '액션: 위장']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Place a fake entity and give it equipment or make it invisible.', '放置虛假實體，讓實體穿上裝備或隱形。', '放置虚假实体，让实体穿上装备或隐形。', '偽のエンティティを配置し、装備を着せたり透明にしたりします。', '가짜 엔티티를 배치해 장비를 입히거나 투명하게 만듭니다.']) }}</p>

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
          <p class="text-base dark:text-white">EntityType</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ET</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The type of entity. (Only non-living entities)', '實體的類型。(只能創非生命的實體)', '实体的类型。(只能创非生命的实体)', 'エンティティの種類。(生物以外のみ作成できます)', '엔티티 종류. (생물이 아닌 엔티티만 만들 수 있습니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ARMOR_STAND</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">EntityName</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">en</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The display name of the entity. (If not set, it will not be displayed)', '實體的顯示名稱。(沒設置就不會顯示)', '实体的显示名称。(没设置就不会显示)', 'エンティティの表示名。(未設定の場合は表示されません)', '엔티티 표시 이름. (설정하지 않으면 표시되지 않습니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Visible</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether the entity is visible.', '實體是否看的見。', '实体是否看的见。', 'エンティティが見えるかどうか。', '엔티티가 보일지 여부.']) }}</p>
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
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The name of the item to be equipped.', '要裝備的物品名稱。', '要装备的物品名称。', '装備するアイテムの名前。', '장착할 아이템 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">EquipmentSlot</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ES</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The slot to equip.', '要裝備的部位。', '要装备的部位。', '装備する部位。', '장착할 부위.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">HEAD</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">duration</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">dt</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Display time. (Below 0 disappears at once, 0 stays forever)', '顯示的時間。(小於0會出現馬上消失，0會永久存在。)', '显示的时间。(小于0会出现马上消失，0会永久存在。)', '表示時間。(0 未満はすぐに消え、0 は永久に残ります)', '표시 시간. (0보다 작으면 바로 사라지고, 0이면 계속 남습니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">DirectionAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">DA</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add coordinates by vector. In order: reference target (Self, Target), add the reference target\'s pitch, add the reference target\'s yaw, pitch, yaw, distance.', '向量增加座標，分別是基準目標(Self、Target)、是否加上基準目標仰角、是否加上基準目標面相角、仰角、面相角、距離。', '向量增加座标，分别是基准目标(Self、Target)、是否加上基准目标仰角、是否加上基准目标面相角、仰角、面相角、距离。', 'ベクトルで座標を加算します。順に、基準ターゲット(Self、Target)、基準ターゲットのピッチを加えるか、ヨーを加えるか、ピッチ、ヨー、距離。', '벡터로 좌표를 더합니다. 순서대로 기준 대상(Self, Target), 기준 대상의 피치 추가 여부, 요(Yaw) 추가 여부, 피치, 요(Yaw), 거리입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Self|true|true|0|0|0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Armor stand attributes', '盔甲架相關屬性', '盔甲架相关属性', '防具立て関連の属性', '갑옷 거치대 관련 속성']) }}</p>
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
          <p class="text-base dark:text-white">HeadAddLoc</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">hal</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to add the location\'s pitch and yaw to the head.', '頭是否加上座標仰角和偏行角。', '头是否加上座标仰角和偏行角。', '頭に座標のピッチとヨーを加えるかどうか。', '머리에 좌표의 피치와 요(Yaw)를 더할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false|false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Head</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">H</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the head.', '頭的角度。', '头的角度。', '頭の角度。', '머리 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Body</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">B</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the body.', '身體的角度。', '身体的角度。', '胴体の角度。', '몸통 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">LeftArm</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">LAR</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the left hand.', '左手的角度。', '左手的角度。', '左手の角度。', '왼손 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">10|0|-10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">RightArm</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">RAR</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the right hand.', '右手的角度。', '右手的角度。', '右手の角度。', '오른손 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">15|0|10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">LeftLeg</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">LLG</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the left leg.', '左腿的角度。', '左腿的角度。', '左足の角度。', '왼쪽 다리 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1|0|-1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">RightLeg</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">RLG</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The angle of the right leg.', '右腿的角度。', '右腿的角度。', '右足の角度。', '오른쪽 다리 각도.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1|0|1</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white"></code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>