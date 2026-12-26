<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Main</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Main settings', '主設定', '主设置', 'メイン設定', '메인 설정']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The initial settings applied to every player at the start.', '此設定為一開始會對每個玩家做的初始設定。', '此设置为一开始会对每个玩家做的初始设置。', '最初にすべてのプレイヤーに適用される初期設定です。', '처음에 모든 플레이어에게 적용되는 초기 설정입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['It can also be changed to other settings.', '也可以轉換成其他設定。', '也可以转换成其他设置。', 'ほかの設定に切り替えることもできます。', '다른 설정으로 바꿀 수도 있습니다.']) }}</p>


  <p class="text-3xl text-red-500 mt-10">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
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
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Class_Name</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Display name.', '顯示名稱。', '显示名称。', '表示名。', '표시 이름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Action</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Action files to load. You can list several.', '要讀取的動作文件，可讀取多個。', '要读取的动作文件，可读取多个。', '読み込むアクションファイル。複数指定できます。', '읽을 액션 파일. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Level</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Level settings to load. You can list several.', '要讀取的等級設定，可讀取多個。', '要读取的等级设置，可读取多个。', '読み込むレベル設定。複数指定できます。', '읽을 레벨 설정. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Point</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Point settings to load. You can list several.', '要讀取的點數設定，可讀取多個。', '要读取的点数设置，可读取多个。', '読み込むポイント設定。複数指定できます。', '읽을 포인트 설정. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Attributes_Point</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attribute point settings to load. You can list several.', '要讀取的屬性點設定，可讀取多個。', '要读取的属性点设置，可读取多个。', '読み込むステータスポイント設定。複数指定できます。', '읽을 능력치 포인트 설정. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Attributes_Stats</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attribute stats settings to load. You can list several.', '要讀取的屬性狀態設定，可讀取多個。', '要读取的属性状态设置，可读取多个。', '読み込むステータス設定。複数指定できます。', '읽을 능력치 설정. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Equipment_Stats</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Equipment stats settings to load. You can list several.', '要讀取的裝備狀態設定，可讀取多個。', '要读取的装备状态设置，可读取多个。', '読み込む装備ステータス設定。複数指定できます。', '읽을 장비 능력치 설정. 여러 개를 읽을 수 있습니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Melee_physics_formula</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Damage formula for normal melee attacks. (With bare hands or a weapon)', '近距離普通攻擊傷害公式。(徒手或拿武器直接攻擊)', '近距离普通攻击伤害公式。(徒手或拿武器直接攻击)', '近距離の通常攻撃のダメージ計算式。(素手または武器での直接攻撃)', '근거리 일반 공격 피해 공식. (맨손이나 무기로 직접 공격)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Range_physics_formula</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Damage formula for normal ranged attacks. (Arrow damage)', '遠距離普通攻擊傷害公式。(箭矢傷害)', '远距离普通攻击伤害公式。(箭矢伤害)', '遠距離の通常攻撃のダメージ計算式。(矢のダメージ)', '원거리 일반 공격 피해 공식. (화살 피해)']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Default_Player:
  Class_Name: '初心者'
  Action:
  - 'Default'
  - 'Novice'
  Level:
  - 'base'
  - 'job'
  Point:
  - 'base'
  - 'job'
  Attributes_Point:
  - 'Point_Novice'
  Attributes_Stats:
  - 'Stats_Ro_Novice'
  Equipment_Stats:
  - 'Stats_Equipment'
  Melee_physics_formula: '&self_Melee_Physical_Attack& * (1+(&self_Eq_Fire_Attack&*&mob_attr_Attributes_Earth&))'
  Range_physics_formula: '&self_Ranage_Physical_Attack& * (1+(&self_Eq_Fire_Attack&*&mob_attr_Attributes_Earth&))'</code>
  </pre>

</template>

<style scoped>

</style>