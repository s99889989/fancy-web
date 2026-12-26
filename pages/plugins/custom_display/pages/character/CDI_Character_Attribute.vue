<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Entity attributes', '實體屬性', '实体属性', 'エンティティの属性', '엔티티 속성']) }}</p>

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
          <p class="text-base dark:text-white">max_health</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum health of a mob.', '生物的最大血量。', '生物的最大血量。', 'モブの最大体力。', '생물의 최대 체력.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">follow_range</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The range in which a mob follows other mobs or players.', '當一個生物正在跟隨其他生物/人的時候的跟隨範圍。', '当一个生物正在跟随其他生物/人的时候的跟随范围。', 'モブがほかのモブや人を追いかける範囲。', '생물이 다른 생물이나 사람을 따라가는 범위.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">knockback_resistance</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Knockback resistance when a mob is attacked.', '當生物被攻擊的時候的擊退抗性。', '当生物被攻击的时候的击退抗性。', 'モブが攻撃されたときのノックバック耐性。', '생물이 공격받을 때의 밀치기 저항.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">movement_speed</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Movement speed of a mob.', '生物的移動速度。', '生物的移动速度。', 'モブの移動速度。', '생물의 이동 속도.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">flying_speed</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Flying speed of the entity.', '實體的飛行速度。', '实体的飞行速度。', 'エンティティの飛行速度。', '엔티티의 비행 속도.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">attack_damage</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Damage dealt when a mob attacks other mobs or entities.', '當生物攻擊其他生物/實體時所造成的傷害。', '当生物攻击其他生物/实体时所造成的伤害。', 'モブがほかのモブやエンティティを攻撃したときのダメージ。', '생물이 다른 생물이나 엔티티를 공격할 때 주는 피해.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">attack_knockback</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attack knockback of a mob.', '生物的攻擊擊退力度。', '生物的攻击击退力度。', 'モブの攻撃によるノックバックの強さ。', '생물의 공격 밀치기 세기.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">attack_speed</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attack speed of a mob.', '生物的攻擊速率。', '生物的攻击速率。', 'モブの攻撃速度。', '생물의 공격 속도.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">armor</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Armor value.', '護甲的防禦值。', '护甲的防御值。', '防具の防御力。', '갑옷의 방어력.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">armor_toughness</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Armor toughness.', '護甲的韌性。', '护甲的韧性。', '防具の強度。', '갑옷의 강인함.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">luck</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Luck for dropped items.', '掉落物品的運氣。', '掉落物品的运气。', 'ドロップアイテムの幸運。', '아이템 드롭 행운.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">horse_jump_strength</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Jump strength of a horse.', '馬跳起來的蓄力條。', '马跳起来的蓄力条。', '馬のジャンプ力。', '말의 점프력.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">zombie_spawn_reinforcements</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Chance of zombie reinforcements.', '殭屍增援的機率。', '僵尸增援的机率。', 'ゾンビの増援が出現する確率。', '좀비 증원 확률.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>