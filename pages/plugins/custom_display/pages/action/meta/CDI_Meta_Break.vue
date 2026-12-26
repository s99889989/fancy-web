<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Break</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Break', '動作: 中斷', '动作: 中断', 'アクション: 中断', '액션: 중단']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Check a condition while running several actions and stop them.', '在執行多個動作時判斷條件來中斷動作。', '在执行多个动作时判断条件来中断动作。', '複数のアクションの実行中に条件を判定して中断します。', '여러 액션을 실행하는 중에 조건을 판단해 중단합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['(Usually used in actions run by Action or Loop)', '(通常用在Action或Loop執行的動作)', '(通常用在Action或Loop执行的动作)', '(通常は Action や Loop で実行されるアクションに使います)', '(보통 Action이나 Loop로 실행되는 액션에 사용합니다)']) }}</p>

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
          <p class="text-base dark:text-white">Mode</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to stop when the condition fails or when it succeeds.', '在條件失敗時中斷，還是在成功時中斷。', '在条件失败时中断，还是在成功时中断。', '条件が失敗したときに中断するか、成功したときに中断するか。', '조건이 실패할 때 중단할지, 성공할 때 중단할지 여부.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['(false stops when the result is not true)', '(false為結果不為true就中斷)', '(false为结果不为true就中断)', '(false は結果が true でないときに中断)', '(false는 결과가 true가 아니면 중단)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ConditionType</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ct</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Condition type.', '條件類型。', '条件类型。', '条件の種類。', '조건 종류.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">Compare</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">ConditionContent</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">cp</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Condition content.', '條件內容。', '条件内容。', '条件の内容。', '조건 내용.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">
BoosBarDisplay:
  Action:
  - Loop[onStart=BoosBarDisplay-Start;onTime=BoosBarDisplay-Time;onEnd=BoosBarDisplay-End;period=10;duration=200]

BoosBarDisplay-Start:
  Action:
  - BossBar[message=&bsb_target_name&-&bsb_target_nowhealth&/&bsb_target_maxhealth&;Style=SEGMENTED_10;Color=RED;Progress=&bsb_target_health_proportion&]

BoosBarDisplay-Time:
  Action:
  - BossBar[message=&bsb_target_name&-&bsb_target_nowhealth&/&bsb_target_maxhealth&;Progress=&bsb_target_health_proportion&]
  - Break[ConditionType=Compare;ConditionContent=&bsb_target_nowhealth&~0.0]
  - BossBar[Delete=true]

BoosBarDisplay-End:
  Action:
  - BossBar[Delete=true]
</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>