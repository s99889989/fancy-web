<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Show your own information in a BossBar.', '用BossBar顯示自身訊息。', '用BossBar显示自身消息。', 'BossBar に自分の情報を表示します。', 'BossBar에 자신의 정보를 표시합니다.']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">BoosBarDisplayShow:
  Action:
  - Loop[onStart=BoosBarDisplayShow-Start;onTime=BoosBarDisplayShow-Time;period=20;duration=0]
BoosBarDisplayShow-Start:
  Action:
  - BossBar[message=&self_name_bossbar&-&self_nowhealth_bossbar&/&self_maxhealth_bossbar&;Color=RED;Style=SOLID] @Self
BoosBarDisplayShow-Time:
  Action:
  - BossBar[message=&self_name_bossbar&-&self_nowhealth_bossbar&/&self_maxhealth_bossbar&;Progress=&self_health_proportion_bossbar&] @Self</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">self_name_bossbar:
  message:
  - content[&lt;fc_self_base_name>]

self_nowhealth_bossbar:
  message:
  - content[&lt;fc_self_base_nowhealth>]
  - math [fc=Dec;m=#.0]

self_maxhealth_bossbar:
  message:
  - content[&lt;fc_self_base_maxhealth>]

self_health_proportion_bossbar:
  message:
  - content[&lt;fc_self_base_nowhealth>/&lt;fc_self_base_maxhealth>]
  - math[fc=Arith]</code>
  </pre>
</template>

<style scoped>

</style>