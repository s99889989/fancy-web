<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show your own information in a BossBar.', '用BossBar顯示自身訊息。', '用BossBar显示自身消息。', 'BossBar に自分の情報を表示します。', 'BossBar에 자신의 정보를 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Turn on when logging in and off when logging out.', '在登入時開啟，在登出後關閉。', '在登录时开启，在登出后关闭。', 'ログイン時に開始し、ログアウト時に停止します。', '접속할 때 켜고 접속을 종료할 때 끕니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Press F to turn it off, and press F again to turn it on.', '在按下F鍵時關閉，再按下F鍵時開啟。', '在按下F键时关闭，再按下F键时开启。', 'F キーを押すとオフになり、もう一度押すとオンになります。', 'F 키를 누르면 꺼지고, 다시 누르면 켜집니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=BoosBarDisplayShow;mark=&self_name_bossbar&BoosBarDisplayShow] ~onJoin
- Action[mark=&self_name_bossbar&amp;BoosBarDisplayShow;stop=true] ~onQuit
- Action[a=BoosBarDisplayShow;mark=&self_name_bossbar&BoosBarDisplayShow] ~onKeyFOFF
- Action[mark=&self_name_bossbar&amp;BoosBarDisplayShow;stop=true] ~onKeyFON</code>
  </pre>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">BoosBarDisplayShow:
  Action:
  - Loop[onStart=BoosBarDisplayShow-Start;onTime=BoosBarDisplayShow-Time;period=20;duration=0]
BoosBarDisplayShow-Start:
  Action:
  - BossBar[message=&self_name_bossbar&-&self_nowhealth_bossbar&/&self_maxhealth_bossbar&;Color=RED;Style=SOLID]
BoosBarDisplayShow-Time:
  Action:
  - BossBar[message=&self_name_bossbar&-&self_nowhealth_bossbar&/&self_maxhealth_bossbar&;Progress=&self_health_proportion_bossbar&]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_name_bossbar:
  message:
  - content[&lt;cd_self_base_name>]

self_nowhealth_bossbar:
  message:
  - content[&lt;cd_self_base_nowhealth>]
  - math [fc=Dec;m=#.0]

self_maxhealth_bossbar:
  message:
  - content[&lt;cd_self_base_maxhealth>]

self_health_proportion_bossbar:
  message:
  - content[&lt;cd_self_base_nowhealth>/&lt;cd_self_base_maxhealth>]
  - math[fc=Arith]</code>
  </pre>

</template>

<style scoped>

</style>