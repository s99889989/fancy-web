<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">EntityStats</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['EntityStats', '實體狀態EntityStats', '实体状态EntityStats', 'エンティティステータス', '엔티티 능력치']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_4.png" alt="">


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
          <p class="text-base dark:text-white">{{ t(['The name of the attribute to add.', '增加的屬性名稱。', '增加的属性名称。', '増やす属性の名前。', '추가할 속성 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">formula</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The formula of the attribute.', '屬性的公式。', '属性的公式。', '属性の計算式。', '속성 공식.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <a href="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/Attribute.html" target="_blank" class="text-base dark:text-white">inherit</a>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The vanilla attribute name.', '原版的屬性名稱。', '原版的属性名称。', 'バニラの属性名。', '바닐라 속성 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <a href="https://hub.spigotmc.org/javadocs/bukkit/org/bukkit/attribute/AttributeModifier.Operation.html" target="_blank" class="text-base dark:text-white">operation</a>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The operation applied to the vanilla attribute.', '要對原版屬性進行的操作。', '要对原版属性进行的操作。', 'バニラの属性に対する操作。', '바닐라 속성에 적용할 작업.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">none</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#必須跟文件名稱相同。
#Must be the same as the file name.
Stats_Default:
#此設定為增加原版的血量。
  #This setting is to increase the blood volume of the original version.
  #Name
  Hp:
    formula: '((100+5 * &self_level_now_base&) * (1+(&self_attr_point_vit&+&self_Eq_Vit&)/100)) + (&self_Eq_HP&)'
    inherit: 'GENERIC_MAX_HEALTH'
    operation: 'ADD_NUMBER'
#此設定只作為統計使用沒實際功能。
  #This setting is only used for statistics and has no actual function.
  Melee_Physical_Attack:
    formula: '2*(&self_attr_point_str&+&self_Eq_Str&)'</code>
  </pre>
</template>

<style scoped>

</style>