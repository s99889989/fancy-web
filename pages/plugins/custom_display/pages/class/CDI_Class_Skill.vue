<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Skill', '技能', '技能', 'スキル', '스킬']) }}</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Skill', '技能', '技能', 'スキル', '스킬']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Abilities that belong to each class.', '每個類別專屬的能力。', '每个类别专属的能力。', 'クラスごとの専用能力です。', '각 클래스 전용 능력입니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>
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
          <p class="text-base dark:text-white">Name</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Skill name.', '技能名稱。', '技能名称。', 'スキル名。', '스킬 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">NeedTarget</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether you must see a target to use the skill.', '是否看到目標才能使用技能。', '是否看到目标才能使用技能。', '対象が見えていないとスキルを使えないかどうか。', '대상이 보여야 스킬을 쓸 수 있는지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">TargetDistance</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The farthest distance at which a target is seen.', '看到目標的最遠距離。', '看到目标的最远距离。', '対象を認識できる最大距離。', '대상을 볼 수 있는 최대 거리.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Mana</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Mana used by the skill.', '技能消耗魔量。', '技能消耗魔量。', 'スキルの消費マナ。', '스킬 마나 소모량.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Cooldown</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Time before the skill can be used again.', '使用技能後要等多久才能再次使用。', '使用技能后要等多久才能再次使用。', 'スキルを再使用できるまでの時間。', '스킬 사용 후 다시 쓸 수 있을 때까지의 시간.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CastDelay</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Time it takes to use this skill.', '使用此技能消耗的時間。', '使用此技能消耗的时间。', 'このスキルの使用にかかる時間。', '이 스킬을 사용하는 데 걸리는 시간.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CastTime</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Cast time of the skill.', '技能施法時間。', '技能施法时间。', 'スキルの詠唱時間。', '스킬 시전 시간.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Skills:
  Archer_DoubleStrafing:
    Base: 0
    Material: 'COAL'
    CustomModelData: 17
    Name: '§e二連矢(&self_class_skill_Archer_DoubleStrafing_now&/&self_class_skill_Archer_DoubleStrafing_max&)'
    Lore:
    - ''
    - '§6同時射出2箭，對敵方單體造成雙倍（物'
    - '§6理攻擊&self_class_skill_Archer_DoubleStrafing_gui&%）物理傷害。施放技能時必'
    - '§6須裝備弓類武器'
    - ''
    - '§6施法距離 : 5.0m'
    - '§6技能延遲: 1.0秒'
    - '§6消耗SP: 15'
    BarName: '䂿'
    NeedTarget: false
    TargetDistance: 10
    CoolDown: 2
    CastTime: 0
    CastDelay: 0
    Mana: 1
    Action:
    - Action[a=Archer_DoubleStrafing]</code>
  </pre>

</template>

<style scoped>

</style>