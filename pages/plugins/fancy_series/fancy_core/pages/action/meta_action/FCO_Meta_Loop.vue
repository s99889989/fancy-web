<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Loop</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Loop', '動作: 持續執行', '动作: 持续执行', 'アクション: ループ', '액션: 반복']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Keep running actions.', '持續執行動作', '持续执行动作', 'アクションを継続して実行します', '액션을 계속 실행합니다']) }}</p>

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
          <p class="text-base dark:text-white">period</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">p</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['How often to execute the onTime action.', '多久執行一次onTime動作。', '多久执行一次onTime动作。', 'onTime アクションを実行する間隔。', 'onTime 액션을 실행하는 간격.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">5</p>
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
          <p class="text-base dark:text-white">{{ t(['How long this action lasts. 0 is unlimited.', '此動作要持續多久。如果設為0表示無限時間。', '此动作要持续多久。如果设为0表示无限时间。', 'このアクションの継続時間。0 は無制限です。', '이 액션의 지속 시간. 0은 무제한입니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['(Remove it on logout, or it keeps running after the player leaves)', '(建議在登出時移除，不然登出還是會繼續執行)', '(建议在登出时移除，不然登出还是会继续执行)', '(ログアウト時に解除することをおすすめします。解除しないとログアウト後も実行され続けます)', '(접속 종료 시 제거하는 것을 권장합니다. 그렇지 않으면 접속을 종료해도 계속 실행됩니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">20</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">onStart</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">os</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run at the start.', '開始執行的動作。', '开始执行的动作。', '開始時に実行するアクション。', '시작할 때 실행할 액션.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">onTime</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ot</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run during the duration.', '持續時間內執行的動作。', '持续时间内执行的动作。', '継続時間中に実行するアクション。', '지속 시간 동안 실행할 액션.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">onEnd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">oe</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run after it ends.', '結束後要執行的動作。', '结束后要执行的动作。', '終了後に実行するアクション。', '종료 후 실행할 액션.']) }}</p>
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
    <code class="dark:text-white">AttackDisplayUp:
  Action:
  - Loop[onStart=AttackDisplayUp-Start,onTime=AttackDisplayUp-Time,onEnd=AttackDisplayUp-End,period=3,duration=20]
AttackDisplayUp-Start:
  Action:
  - createHD[m={cd_damage},HDtype=loc,x=0,y=0.5,z=0] @=target
  - addLineHD[m=%player_name%]
AttackDisplayUp-Time:
  Action:
  - teleportHD[HDtype=loc,x=0,y=0.1,z=0] @=targetLocation
AttackDisplayUp-End:
  Action:
  - deleteHD</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>