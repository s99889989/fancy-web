<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Delay</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Delay', '動作：延遲', '动作：延迟', 'アクション: 遅延', '액션: 지연']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Delay the action.', '讓動作延遲。', '让动作延迟。', 'アクションを遅らせます。', '액션을 지연시킵니다.']) }}</p>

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
          <p class="text-base dark:text-white">Ticks</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">t</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Delay time. (In ticks) (20 ticks = 1 second)', '延遲時間。(單位為ticks) (20ticks=1秒)', '延迟时间。(单位为ticks) (20ticks=1秒)', '遅延時間。(単位は tick) (20 ticks = 1 秒)', '지연 시간. (단위는 틱) (20틱 = 1초)']) }}</p>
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
    <code class="dark:text-white">EmojiHelpHD:
  Action:
  - Condition[Contains=&self_cast_command_help&=!help]
  - Hologram[Function=create;m=䂞;x=0;y=&hd_emoji_height&;z=0] @=self
  - Delay[Ticks=1]
  - Hologram[Function=removeTextLine;m=0]
  - Hologram[Function=addTextLine;m=䂟]
  - Delay[Ticks=1]
  - Hologram[Function=removeTextLine;m=0]
  - Hologram[Function=addTextLine;m=䂠]
  - Delay[Ticks=1]
  - Hologram[Function=removeTextLine;m=0]
  - Hologram[Function=addTextLine;m=䂡]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>