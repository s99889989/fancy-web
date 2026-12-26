<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Content', '內容', '内容', '内容', '내용']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-lg dark:text-white">{{ t(['Convert variables such as placeholders.', '對佔位符等變量做轉換。', '对占位符等变量做转换。', 'プレースホルダーなどの変数を変換します。', '플레이스홀더 같은 변수를 변환합니다.']) }}</p>

  <p class="text-lg dark:text-white pt-16">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-lg dark:text-white">{{ t(['Insert PlaceholderAPI content for the target.', '放入目標PlaceholderAPI內容。', '放入目标PlaceholderAPI内容。', '対象の PlaceholderAPI の内容を入れます。', '대상의 PlaceholderAPI 내용을 넣습니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['PlaceholderAPI cannot choose who it applies to, so you must set the target. Without one, it refers to yourself.', '因為PlaceholderAPI本身不能指定對象，就要指定目標，沒有指定對象就是代表自己。', '因为PlaceholderAPI本身不能指定对象，就要指定目标，没有指定对象就是代表自己。', 'PlaceholderAPI 自体は対象を指定できないため、ターゲットを指定する必要があります。指定しない場合は自分になります。', 'PlaceholderAPI 자체는 대상을 지정할 수 없으므로 대상을 따로 지정해야 합니다. 지정하지 않으면 자신이 됩니다.']) }}</p>


  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">target_name:#名稱自行命名，不要重複就好。
  message:
  - content[%player_name%] @=target

self_name:#Name the name yourself, don’t repeat it.
  message:
  - content[%player_name%]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['Insert the plugin\'s own placeholders.', '放入插件內的佔位符。', '放入插件内的占位符。', 'プラグイン内蔵のプレースホルダーを入れます。', '플러그인에 내장된 플레이스홀더를 넣습니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['You do not need to set a target, because the placeholder already includes it.', '不需要指定對象，因為佔位符內就有指定。', '不需要指定对象，因为占位符内就有指定。', 'プレースホルダー自体に対象が含まれるため、対象を指定する必要はありません。', '플레이스홀더 안에 대상이 지정되어 있으므로 따로 지정할 필요가 없습니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['To include information about both sides, use the built-in placeholders.', '如果要放入雙方的資訊，只能用內建佔位符。', '如果要放入双方的信息，只能用内建占位符。', '双方の情報を入れたい場合は、内蔵プレースホルダーを使う必要があります。', '양쪽의 정보를 모두 넣으려면 내장 플레이스홀더만 사용할 수 있습니다.']) }}</p>

  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_target_name:
  message:
  - content[&lt;cd_self_name&gt;&lt;cd_target_name&gt;]</code>
  </pre>

  <p class="text-lg dark:text-white pt-10">{{ t(['Insert content that is already converted.', '放入轉換過的內容。', '放入转换过的内容。', '変換済みの内容を入れます。', '변환된 내용을 넣습니다.']) }}</p>
  <p class="text-lg dark:text-white">{{ t(['You can convert several times with custom placeholders.', '可以使用自訂佔位符，多次轉換。', '可以使用自定义占位符，多次转换。', 'カスタムプレースホルダーを使って何度も変換できます。', '사용자 지정 플레이스홀더로 여러 번 변환할 수 있습니다.']) }}</p>

  <pre class="max-w-lg bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_target_name_cc:
  message:
  - content[&amp;self_target_name&amp;&amp;self_target_name&amp;]</code>
  </pre>
  <br/><br/><br/>
</template>

<style scoped>



</style>