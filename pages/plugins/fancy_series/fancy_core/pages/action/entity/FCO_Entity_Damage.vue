<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Damage</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Damage', '動作: 傷害', '动作: 伤害', 'アクション: ダメージ', '액션: 피해']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Damage the target.', '對目標造成傷害。', '对目标造成伤害。', '対象にダメージを与えます。', '대상에게 피해를 줍니다.']) }}</p>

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
          <p class="text-base dark:text-white">Amount</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">a</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The amount.', '量。', '量。', '量。', '양.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Type</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">t</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attack type.', '攻擊類型。', '攻击类型。', '攻撃の種類。', '공격 유형.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['Only needed when FancyCore is the damage core.', '傷害判斷的核心，使用FancyCore，才需要用到這設定。', '伤害判断的核心，使用FancyCore，才需要用到这设置。', 'ダメージ判定のコアに FancyCore を使う場合のみ必要な設定です。', '피해 판정 코어로 FancyCore를 쓸 때만 필요한 설정입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">default</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">{{ t(['Damage type', '傷害類型', '伤害类型', 'ダメージの種類', '피해 유형']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Only works when FancyCore is the damage core.', '傷害判斷核心需使用FancyCore，才會有作用。', '伤害判断核心需使用FancyCore，才会有作用。', 'ダメージ判定のコアに FancyCore を使っている場合のみ有効です。', '피해 판정 코어로 FancyCore를 사용해야 작동합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Based on the settings in Other/CustomCore.yml.', '會以Other/CustomCore.yml裡面的設定為基礎。', '会以Other/CustomCore.yml里面的设置为基础。', 'Other/CustomCore.yml の設定をもとにします。', 'Other/CustomCore.yml의 설정을 기반으로 합니다.']) }}</p>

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
          <p class="text-base dark:text-white">melee</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount as damage and counts as a physical attack.', '直接造成Amount值的傷害，但會觸發物理攻擊的判斷。', '直接造成Amount值的伤害，但会触发物理攻击的判断。', 'Amount の値のダメージを直接与え、物理攻撃として判定します。', 'Amount 값만큼 직접 피해를 주며 물리 공격으로 판정합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">melee_add</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount + Melee_Physics as damage.', '會讓Amount值+上Melee_Physics的值造成傷害。', '会让Amount值+上Melee_Physics的值造成伤害。', 'Amount の値に Melee_Physics の値を足したダメージを与えます。', 'Amount 값에 Melee_Physics 값을 더해 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">melee_multipl</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Melee_Physics * Amount / 100 as damage.', '會以Melee_Physics的值*Amount/100造成傷害。', '会以Melee_Physics的值*Amount/100造成伤害。', 'Melee_Physics の値 * Amount / 100 のダメージを与えます。', 'Melee_Physics 값 * Amount / 100의 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">magic</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount as damage and counts as a magic attack.', '直接造成Amount值的傷害，但會觸發魔法攻擊的判斷。', '直接造成Amount值的伤害，但会触发魔法攻击的判断。', 'Amount の値のダメージを直接与え、魔法攻撃として判定します。', 'Amount 값만큼 직접 피해를 주며 마법 공격으로 판정합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">magic_add</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount + Magic_Attack as damage.', '會讓Amount值+上Magic_Attack的值造成傷害。', '会让Amount值+上Magic_Attack的值造成伤害。', 'Amount の値に Magic_Attack の値を足したダメージを与えます。', 'Amount 값에 Magic_Attack 값을 더해 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">magic_multiply</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Magic_Attack * Amount / 100 as damage.', '會以Magic_Attack的值*Amount/100造成傷害。', '会以Magic_Attack的值*Amount/100造成伤害。', 'Magic_Attack の値 * Amount / 100 のダメージを与えます。', 'Magic_Attack 값 * Amount / 100의 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">range</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount as damage and counts as a physical attack.', '直接造成Amount值的傷害，但會觸發物理攻擊的判斷。', '直接造成Amount值的伤害，但会触发物理攻击的判断。', 'Amount の値のダメージを直接与え、物理攻撃として判定します。', 'Amount 값만큼 직접 피해를 주며 물리 공격으로 판정합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">range_add</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Amount + Range_Physics as damage.', '會讓Amount值+上Range_Physics的值造成傷害。', '会让Amount值+上Range_Physics的值造成伤害。', 'Amount の値に Range_Physics の値を足したダメージを与えます。', 'Amount 값에 Range_Physics 값을 더해 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">range_multiply</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Deals Range_Physics * Amount / 100 as damage.', '會以Range_Physics的值*Amount/100造成傷害。', '会以Range_Physics的值*Amount/100造成伤害。', 'Range_Physics の値 * Amount / 100 のダメージを与えます。', 'Range_Physics 값 * Amount / 100의 피해를 줍니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">FlashAttack:
  Action:
  - Damage[Amount=&self_class_skill_Slam_amount&]</code>
  </pre>

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">RangeAttack:
  Action:
  - Damage[Type=range_add]</code>
  </pre>

  <br/><br/><br/>
</template>

<style scoped>

</style>