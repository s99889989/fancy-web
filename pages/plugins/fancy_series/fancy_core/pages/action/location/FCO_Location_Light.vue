<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Light</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Light', '動作: 發光', '动作: 发光', 'アクション: 発光', '액션: 발광']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Emit torch-like light at the specified location.', '在指定座標發出類似火把的亮光。', '在指定座标发出类似火把的亮光。', '指定した座標で松明のような光を発します。', '지정한 좌표에서 횃불 같은 빛을 냅니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Requires', '需要', '需要', '必要なプラグイン:', '필요한 플러그인:']) }} <a href="https://www.spigotmc.org/resources/lightapi.4510/" target="_blank">LightAPI</a></p>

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
          <p class="text-base dark:text-white">LightLevel</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">LL</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Light level. (1~15)', '光亮等級。(1~15)', '光亮等级。(1~15)', '明るさ。(1~15)', '밝기. (1~15)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Duration</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">dt</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Duration.', '持續時間。', '持续时间。', '継続時間。', '지속 시간.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">20</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">LightDemo:
  Action:
  - Light[ll=10;dt=10] @LocTarget{LA=0|2|0}</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>