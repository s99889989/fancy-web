<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Model</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Model', '動作: 模型生物', '动作: 模型生物', 'アクション: モデル', '액션: 모델']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Summon a model.', '召喚模型生物。', '召唤模型生物。', 'モデルのモブを召喚します。', '모델 몹을 소환합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Requires the Model-Engine plugin.', '需要Model-Engine插件。', '需要Model-Engine插件。', 'Model-Engine プラグインが必要です。', 'Model-Engine 플러그인이 필요합니다.']) }}</p>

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
          <p class="text-base dark:text-white">modelid</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m, mid, model</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The model ID.', '模型的ID。', '模型的ID。', 'モデルの ID。', '모델 ID.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">state</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">s</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The model state. (state|lerpin|lerpout|speed)', '模型的姿勢。(state|lerpin|lerpout|speed)', '模型的姿势。(state|lerpin|lerpout|speed)', 'モデルの状態。(state|lerpin|lerpout|speed)', '모델 상태. (state|lerpin|lerpout|speed)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">idle|0|1|1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">teleport</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">tp</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to move the model.', '是否移動模型。', '是否移动模型。', 'モデルを移動するかどうか。', '모델을 이동할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">delete</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">d</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Delete the model.', '刪除模型。', '删除模型。', 'モデルを削除します。', '모델을 삭제합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['This example uses ModelEngine\'s example model.', '使用ModelEngine的範例模型作為範例。', '使用ModelEngine的示例模型作为示例。', 'ModelEngine のサンプルモデルを使った例です。', 'ModelEngine의 예제 모델을 사용한 예시입니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">ModelDemo:
  Action:
  - Model[mid=kindletronjr] @LocTarget{LA=0|&attack_number_height&|0}
  - Delay[Ticks=20]
  - Model[tp=true] @LocAdd{LA=0|2|0}
  - Delay[Ticks=20]
  - Model[state=attack|3|2|1]
  - Delay[Ticks=100]
  - Model[d=true]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>