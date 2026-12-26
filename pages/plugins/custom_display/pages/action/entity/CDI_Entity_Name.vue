<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Name</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Name', '動作: 名稱', '动作: 名称', 'アクション: 名前', '액션: 이름']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Change the name shown above the head. It is only shown on the client and does not affect the name on the server.', '更改顯示在頭上的名稱，不影響伺服器名稱設定，只在客戶端顯示。', '更改显示在头上的名称，不影响服务器名称设置，只在客户端显示。', '頭上に表示される名前を変更します。サーバー側の名前設定には影響せず、クライアントでのみ表示されます。', '머리 위에 표시되는 이름을 변경합니다. 서버의 이름 설정에는 영향을 주지 않고 클라이언트에만 표시됩니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This cannot be used on players.', '更改無法用在玩家上。', '更改无法用在玩家上。', 'プレイヤーには使用できません。', '플레이어에게는 사용할 수 없습니다.']) }}</p>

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
          <p class="text-base dark:text-white">Message</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Display content.', '顯示內容。', '显示内容。', '表示する内容。', '표시할 내용.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Always</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Show always, or only when pointing at the mob.', '一直顯示，還是指向那怪物時顯示。', '一直显示，还是指向那怪物时显示。', '常に表示するか、モブに視点を合わせたときだけ表示するか。', '항상 표시할지, 몹을 바라볼 때만 표시할지 여부.']) }}</p>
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
    <code class="dark:text-white">NameDisplayAttackMonster:
  Action:
  - Condition[entityTypeList=Monster]
  - Loop[onTime=NameDisplayAttackMonster-Time;period=40;duration=unlimited]
NameDisplayAttackMonster-Time:
  Action:
   - Name[m={cd_health_conversion}{target_name}{cd_target_health};Always=true;healthConver=health-monster-name]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>