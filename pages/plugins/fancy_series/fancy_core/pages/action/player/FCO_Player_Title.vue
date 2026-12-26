<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Title', '標題', '标题', 'タイトル', '타이틀']) }}</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Title', '動作: 標題', '动作: 标题', 'アクション: タイトル', '액션: 타이틀']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Show a title', '標題顯示', '标题显示', 'タイトルを表示します', '타이틀 표시']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/action/player/Title.png" alt="">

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
          <p class="text-base dark:text-white">title</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">t</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Title text', '標題內容', '标题内容', 'タイトルの内容', '타이틀 내용']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">subtitle</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">s</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Subtitle text', '副標題內容', '副标题内容', 'サブタイトルの内容', '부제목 내용']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">fadeIn</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">fi</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Title fade-in time, in ticks.', '標題淡入時間,以tick為單位。', '标题淡入时间,以tick为单位。', 'タイトルのフェードイン時間(tick 単位)。', '타이틀 페이드인 시간(틱 단위).']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">10</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">duration</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">d</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Title display time, in ticks.', '標題停留/展示時長,以tick為單位。', '标题停留/展示时长,以tick为单位。', 'タイトルの表示時間(tick 単位)。', '타이틀 표시 시간(틱 단위).']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">70</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">fadeOut</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">fo</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Title fade-out time, in ticks.', '標題淡出時間,以tick為單位。', '标题淡出时间,以tick为单位。', 'タイトルのフェードアウト時間(tick 単位)。', '타이틀 페이드아웃 시간(틱 단위).']) }}</p>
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
    <code class="dark:text-white">Title1:
  Action:
  - Title[title=§0䂁,subtitle=§0䂁,fadeIn=1,duration=5,fadeOut=1]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>