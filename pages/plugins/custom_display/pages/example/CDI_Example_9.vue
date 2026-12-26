<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Example', '範例', '示例', '例', '예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Show health and other information above a mob\'s head.', '在生物頭上顯示血量等資訊。', '在生物头上显示血量等信息。', 'モブの頭上に体力などの情報を表示します。', '몹의 머리 위에 체력 등의 정보를 표시합니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Action:', '動作：', '动作：', 'アクション：', '액션:']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Only one should be shown, so it needs a mark. Without it, several appear.', '因為只需要顯示一個，所以必須用mark標記，不然會出現好幾個。', '因为只需要显示一个，所以必须用mark标记，不然会出现好几个。', '1 つだけ表示したいので、mark でラベルを付ける必要があります。付けないと複数表示されます。', '하나만 표시해야 하므로 mark로 표시해야 합니다. 그렇지 않으면 여러 개가 나타납니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:

- Action[a=EntityTopDisplayMonster;mark=&hd_target_uuid&amp;EntityTopDisplayMonster;nt=true] ~onAttack @Target{Filters=Monster}

- Action[a=EntityTopDisplayAnimal;mark=&hd_target_uuid&amp;EntityTopDisplayAnimal;nt=true] ~onAttack @Target{Filters=Animal}

- Action[a=EntityTopDisplayPlayer;mark=&hd_target_uuid&amp;EntityTopDisplayPlayer;nt=true] ~onAttack @Target{Filters=Player}</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['Show information above the target\'s head.', '在目標頭上顯示資訊。', '在目标头上显示信息。', '対象の頭上に情報を表示します。', '대상의 머리 위에 정보를 표시합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The target is a mob in the monster list.', '目標為怪物列表內的生物。', '目标为怪物列表内的生物。', '対象はモンスターリスト内のモブです。', '대상은 몬스터 목록에 있는 생물입니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">EntityTopDisplayMonster:
  Action:
  - Loop[onStart=EntityTopDisplayMonster-Start;onTime=EntityTopDisplayMonster-Time;onEnd=EntityTopDisplayMonster-End;period=10;duration=200]

EntityTopDisplayMonster-Start:
  Action:
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_monster_health_proportion&] @LocTarget{LA=0|&hd_target_height&|0}

EntityTopDisplayMonster-Time:
  Action:
  - Hologram[teleport=true] @LocTarget{LA=0|&hd_target_height&|0}
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_monster_health_proportion&]
  - Break[ConditionType=Compare;cp=&hd_target_nowhealth&~0]
  - Hologram[delete=true]
  - Action[mark=&hd_target_uuid&amp;EntityTopDisplayMonster;stop=true]

EntityTopDisplayMonster-End:
  Action:
  - Hologram[delete=true]</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['The target is a mob in the animal list.', '目標為動物列表內的生物。', '目标为动物列表内的生物。', '対象は動物リスト内のモブです。', '대상은 동물 목록에 있는 생물입니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">EntityTopDisplayAnimal:
  Action:
  - Loop[onStart=EntityTopDisplayAnimal-Start;onTime=EntityTopDisplayAnimal-Time;onEnd=EntityTopDisplayAnimal-End;period=10;duration=200]

EntityTopDisplayAnimal-Start:
  Action:
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_animal_health_proportion&] @LocTarget{LA=0|&hd_target_height&|0}

EntityTopDisplayAnimal-Time:
  Action:
  - Hologram[teleport=true] @LocTarget{LA=0|&hd_target_height&|0}
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_animal_health_proportion&]
  - Break[ConditionType=Compare;cp=&hd_target_nowhealth&~0]
  - Hologram[delete=true]
  - Action[mark=&hd_target_uuid&amp;EntityTopDisplayAnimal;stop=true]

EntityTopDisplayAnimal-End:
  Action:
  - Hologram[delete=true]</code>
  </pre>

  <p class="text-2xl dark:text-white">{{ t(['The target is a player in the player list.', '目標為玩家列表內的玩家。', '目标为玩家列表内的玩家。', '対象はプレイヤーリスト内のプレイヤーです。', '대상은 플레이어 목록에 있는 플레이어입니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">EntityTopDisplayPlayer:
  Action:
  - Loop[onStart=EntityTopDisplayPlayer-Start;onTime=EntityTopDisplayPlayer-Time;onEnd=EntityTopDisplayPlayer-End;period=20;duration=200]

EntityTopDisplayPlayer-Start:
  Action:
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_player_health_proportion&] @LocTarget{LA=0|&hd_target_height&|0}
  - Hologram[cm=2;m=&target_nowmana&/&target_maxmana&&hd_target_player_mmocore_mana_proportion&]

EntityTopDisplayPlayer-Time:
  Action:
  - Hologram[teleport=true;LocAdd=0|&hd_target_height&|0] @LocTarget{LA=0|&hd_target_height&|0}
  - Hologram[cm=1;m=&hd_target_nowhealth&/&hd_target_maxhealth&&hd_target_player_health_proportion&]
  - Hologram[cm=2;m=&target_nowmana&/&target_maxmana&&hd_target_player_mmocore_mana_proportion&]
  - Break[ConditionType=Compare;cp=&hd_target_nowhealth&~0]
  - Hologram[delete=true]
  - Action[mark=&hd_target_uuid&amp;EntityTopDisplayPlayer;stop=true]

EntityTopDisplayPlayer-End:
  Action:
  - Hologram[delete=true]</code>
  </pre>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Characters:', '字元：', '字符：', 'キャラクター：', '문자:']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">#目標的UUID
#UUID of the target
hd_target_uuid:
  message:
  - content[&lt;cd_target_base_uuid>]

#目前目標血量
#Current target blood volume.
hd_target_nowhealth:
  message:
  - content[&lt;cd_target_base_nowhealth>]
  - math [fc=Dec;m=#.0]

#目前目標最高血量
#The highest HP currently targeted.
hd_target_maxhealth:
  message:
  - content[&lt;cd_target_base_maxhealth>]

#頭上顯示全息圖的高度
#The height of the hologram is displayed on the head.
hd_target_height:
  message:
  - content[&lt;cd_target_base_height>+1.2]
  - math[fc=Arith]

#把血量10分比轉成特定字
#Convert the blood volume 10 points ratio into a specific word.
hd_target_monster_health_proportion:
  message:
  - content[&lt;cd_target_base_nowhealth>/&lt;cd_target_base_maxhealth>*10]
  - math[fc=Arith]
  - math [fc=Dec;m=#]
  - Conver[function=ExSame;m=10>䁩,9>䁨,8>䁧,7>䁦,6>䁥,5>䁤,4>䁣,3>䁢,2>䁡,1>䁠,0>䁠]hd_target_animal_health_proportion:
  message:
  - content[&lt;cd_target_base_nowhealth>/&lt;cd_target_base_maxhealth>*10]
  - math[fc=Arith]
  - math [fc=Dec;m=#]
  - Conver[function=ExSame;m=10>䁽,9,䁼,8>䁻,7>䁺,6>䁹,5>䁸,4>䁷,3>䁶,2>䁵,1>䁴,0>䁴]hd_target_player_health_proportion:
  message:
  - content[&lt;cd_target_base_nowhealth>/&lt;cd_target_base_maxhealth>*10]
  - math[fc=Arith]
  - math [fc=Dec;m=#]
  - Conver[function=ExSame;m=10>䁋,9>䁊,8>䁉,7>䁈,6>䁇,5>䁆,4>䁅,3>䁄,2>䁃,1>䁂,0>䁂]

#目標玩家的MMOCore目前魔量。
#The MMOCore of the target player is currently magical.
hd_target_player_newmana:
  message:
  - content[%mmocore_mana%]

#目標玩家的MMOCore最高魔量。
#The target player's MMOCore maximum magic power.
hd_target_player_maxmana:
  message:
  - content[%mmocore_stat_max_mana%]

#把MMOCore魔量10分比轉成特定字。
#Convert MMOCore magic quantity 10 points ratio into specific words.
hd_target_player_mmocore_mana_proportion:
  message:
  - content[%mmocore_mana%/%mmocore_stat_max_mana%*10]
  - math[fc=Arith]
  - math [fc=Dec;m=#]
  - Conver[function=ExSame;m=10>䁕,9>䁔,8>䁓,7>䁒,6>䁑,5>䁐,4>䁏,3>䁎,2>䁍,1>䁌,0>䁌]</code>
  </pre>

</template>

<style scoped>

</style>