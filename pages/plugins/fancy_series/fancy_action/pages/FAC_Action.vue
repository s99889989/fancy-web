<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl text-red-500">{{ t(['Action: Action', '動作: 動作', '动作: 动作', 'アクション: アクション', '액션: 액션']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Trigger other action lists', '觸發其他動作列表', '触发其他动作列表', 'ほかのアクションリストを実行します', '다른 액션 목록을 실행합니다']) }}</p>
  <p class="text-2xl text-red-500">{{ t(['Attributes', '屬性', '属性', '属性', '속성']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Attribute', '屬性名稱', '属性名称', '属性名', '속성 이름']) }}</p>

        </th>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Aliases', '縮寫', '缩写', '省略形', '약어']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Default', '預設值', '默认值', 'デフォルト値', '기본값']) }}</p>
        </th>
      </tr>
      </thead>
      <tbody>
      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>Action</p>
        </th>
        <td class="px-6 py-4">
          <p>a</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['The name of the list to be triggered.', '要觸發的列表名稱。', '要触发的列表名称。', '実行するリストの名前。', '실행할 목록 이름.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>NeedTarget</p>
        </th>
        <td class="px-6 py-4">
          <p>nt</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Whether a target is required.', '是否需要目標才執行。', '是否需要目标才执行。', '対象がいるときだけ実行するかどうか。', '대상이 있어야 실행할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>Count</p>
        </th>
        <td class="px-6 py-4">
          <p>c</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Number of executions.', '執行次數。', '执行次数。', '実行回数。', '실행 횟수.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>CountPeriod</p>
        </th>
        <td class="px-6 py-4">
          <p>cp</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Execution interval.', '執行間隔。', '执行间隔。', '実行間隔。', '실행 간격.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>Mark</p>
        </th>
        <td class="px-6 py-4">
          <p>m</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Action label. (Required if only one instance of this action may run)', '動作標記.(如果要讓該動作，為唯一動作就必須啟用)', '动作标记.(如果要让该动作，为唯一动作就必须启用)', 'アクションのラベル。(このアクションを唯一にするには有効にする必要があります)', '액션 라벨. (이 액션을 하나만 실행하려면 설정해야 합니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Random number', '亂數', '随机数', '乱数', '난수']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>stop</p>
        </th>
        <td class="px-6 py-4">
          <p>s</p>
        </td>
        <td class="px-6 py-4">
          <p>{{ t(['Whether to clear the action. (Only works with an action label)', '是否為清除動作.(必須啟用動作標記才有作用)', '是否为清除动作.(必须启用动作标记才有作用)', 'アクションを消去するかどうか。(アクションのラベルが有効な場合のみ機能します)', '액션을 제거할지 여부. (액션 라벨을 설정해야 작동합니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p>false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>

  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">

  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=Class_ActionBarDisplay;mark=&self_name&Class_ActionBarDisplay] ~onJoin
- Action[mark=&self_name&amp;Class_ActionBarDisplay;stop=true] ~onQuit</code>
  </pre>
<br/>
</template>

<style scoped>

</style>