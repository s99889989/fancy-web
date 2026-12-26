<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">ClassAttr</p>
  <p class="text-2xl text-red-500">{{ t(['Action: ClassAttr', '動作: 職業屬性', '动作: 职业属性', 'アクション: クラスステータス', '액션: 클래스 능력치']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Set a temporary class attribute.', '設置臨時職業屬性。', '设置临时职业属性。', '一時的なクラスステータスを設定します。', '임시 클래스 능력치를 설정합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Temporarily increase a class attribute.', '暫時增加某個職業屬性量。', '暂时增加某个职业属性量。', 'クラスステータスを一時的に増やします。', '클래스 능력치를 일시적으로 올립니다.']) }}</p>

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
          <p class="text-base dark:text-white">Type</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">t</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The type of attribute to be set. (status, equipment, point)', '要設置的屬性類型。(status、equipment、point)', '要设置的属性类型。(status、equipment、point)', '設定するステータスの種類。(status、equipment、point)', '설정할 능력치 종류. (status, equipment, point)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">status</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Attributes</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">attr</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The attribute to be set.', '要設置的屬性。', '要设置的属性。', '設定するステータス。', '설정할 능력치.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Label</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">l</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['To stack the same attribute without overwriting it, use labels with different names.', '如果要使用同種屬性，不造成效果覆蓋，就必須使用不同名稱的標籤。', '如果要使用同种属性，不造成效果覆盖，就必须使用不同名称的标签。', '同じステータスを上書きせずに重ねるには、別の名前のラベルを使う必要があります。', '같은 능력치를 덮어쓰지 않고 함께 쓰려면 서로 다른 이름의 라벨을 사용해야 합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Amount</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">a</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The amount of increase.', '增加的量。', '增加的量。', '増加量。', '증가량.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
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
          <p class="text-base dark:text-white">{{ t(['Duration. (0 is unlimited, until a restart or plugin reload)', '持續時間。(0為無限時間，直到重啟或重新讀取插件)', '持续时间。(0为无限时间，直到重启或重新读取插件)', '継続時間。(0 は無制限。再起動またはプラグインの再読み込みまで続きます)', '지속 시간. (0은 무제한이며 재시작하거나 플러그인을 다시 불러올 때까지 유지됩니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">200</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Swordman_Endure:
  Action:
  - ClassAttr[Attr=GENERIC_KNOCKBACK_RESISTANCE;a=1;dt=100]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>