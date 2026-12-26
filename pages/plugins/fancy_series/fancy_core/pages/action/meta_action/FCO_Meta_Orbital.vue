<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Orbital</p>
  <p class="text-2xl text-red-500">{{ t(['Action: Orbital', '動作: 軌道式', '动作: 轨道式', 'アクション: 軌道', '액션: 궤도']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['This action needs two locations, otherwise it will not work.', '此動作必須要有兩個座標點，不然不會運作。', '此动作必须要有两个座标点，不然不会运作。', 'このアクションには 2 つの座標が必要です。ない場合は動作しません。', '이 액션에는 좌표 두 개가 필요하며, 없으면 작동하지 않습니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Actions that need a location use the one given by this action.', '如果使用的動作有座標需求，該動作就會使用此動作給的座標。', '如果使用的动作有座标需求，该动作就会使用此动作给的座标。', '使用するアクションが座標を必要とする場合、このアクションの座標が使われます。', '사용하는 액션에 좌표가 필요하면 이 액션이 제공하는 좌표를 사용합니다.']) }}</p>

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
          <p class="text-base dark:text-white">onTimeHit</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">oth</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run on a hit during the duration.', '持續時間內命中執行的動作。', '持续时间内命中执行的动作。', '継続時間中に命中したときに実行するアクション。', '지속 시간 중 명중했을 때 실행할 액션.']) }}</p>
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

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">onEndHit</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">oeh</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Actions run when a target is hit. (The onEnd actions also run after the hit)', '如果命中目標該做什麼動作。(命中後也會執行onEnd動作)', '如果命中目标该做什麽动作。(命中后也会执行onEnd动作)', '対象に命中したときのアクション。(命中後に onEnd アクションも実行されます)', '대상에 명중했을 때의 액션. (명중 후 onEnd 액션도 실행됩니다)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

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
          <p class="text-base dark:text-white">1</p>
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
          <p class="text-base dark:text-white">{{ t(['How long will this action last.', '此動作要持續多久。', '此动作要持续多久。', 'このアクションの継続時間。', '이 액션의 지속 시간.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">100</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">OrbitalDeviation</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">od</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Offset settings. In order: add the reference target\'s pitch, add the reference target\'s yaw, randomly flip the yaw, pitch, yaw.', '偏移設定，分別是是否加上基準目標仰角、是否加上基準目標面相角、面相角是否隨機正負、仰角、面相角。', '偏移设置，分别是是否加上基准目标仰角、是否加上基准目标面相角、面相角是否随机正负、仰角、面相角。', 'オフセット設定。順に、基準ターゲットのピッチを加えるか、ヨーを加えるか、ヨーの正負をランダムにするか、ピッチ、ヨー。', '오프셋 설정. 순서대로 기준 대상의 피치 추가 여부, 요(Yaw) 추가 여부, 요(Yaw)의 부호를 무작위로 할지 여부, 피치, 요(Yaw)입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true|true|false|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">speed</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">s</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Skill speed. (Smaller is faster)', '技能運行速度。(越小越快)', '技能运行速度。(越小越快)', 'スキルの速度。(小さいほど速い)', '스킬 속도. (작을수록 빠름)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">20</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HitRange</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">hr</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Hit detection range.', '命中判定範圍。', '命中判定范围。', '命中判定の範囲。', '명중 판정 범위.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0.8</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HitCount</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">hc</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Limit on the number of hits. 0 is unlimited.', '限制命中次數。設0為不限命中次數。', '限制命中次数。设0为不限命中次数。', '命中回数の上限。0 は無制限です。', '명중 횟수 제한. 0은 무제한입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">HitStop</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">hs</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to stop the action after reaching the hit limit.', '命中次數過後，是否停止動作。', '命中次数过后，是否停止动作。', '命中回数に達したらアクションを止めるかどうか。', '명중 횟수를 채운 뒤 액션을 멈출지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">StartLocAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">SLA</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add coordinates to the starting point.', '起點增加座標。', '起点增加座标。', '始点に座標を加算します。', '시작점에 좌표를 더합니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['In order: add your own pitch, add your own yaw, pitch, yaw, distance, height.', '分別是，是否加上自身仰角、是否加上自身面相角、仰角、面相角、距離、高度。', '分别是，是否加上自身仰角、是否加上自身面相角、仰角、面相角、距离、高度。', '順に、自分のピッチを加えるか、自分のヨーを加えるか、ピッチ、ヨー、距離、高さ。', '순서대로 자신의 피치 추가 여부, 자신의 요(Yaw) 추가 여부, 피치, 요(Yaw), 거리, 높이입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true|true|0|0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">EndLocAdd</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">ELA</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Add coordinates to the end point.', '終點增加座標。', '终点增加座标。', '終点に座標を加算します。', '끝점에 좌표를 더합니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['In order: add the target\'s pitch, add the target\'s yaw, pitch, yaw, distance, height.', '分別是，是否加上目標仰角、是否加上目標面相角、仰角、面相角、距離、高度。', '分别是，是否加上目标仰角、是否加上目标面相角、仰角、面相角、距离、高度。', '順に、対象のピッチを加えるか、対象のヨーを加えるか、ピッチ、ヨー、距離、高さ。', '순서대로 대상의 피치 추가 여부, 대상의 요(Yaw) 추가 여부, 피치, 요(Yaw), 거리, 높이입니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true|true|0|0|0|0</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">selfDead</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">sd</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to cancel the task if you die.', '如果自身死亡任務是否取消。', '如果自身死亡任务是否取消。', '自分が死亡したときにタスクを取り消すかどうか。', '자신이 죽으면 작업을 취소할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">targetDead</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">td</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Whether to cancel the task if the target dies.', '如果目標死亡任務是否取消。', '如果目标死亡任务是否取消。', '対象が死亡したときにタスクを取り消すかどうか。', '대상이 죽으면 작업을 취소할지 여부.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">true</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Magician_SoulStrike:
  Action:
  - Orbital[onStart=Magician_SoulStrike-Start;onTime=Magician_SoulStrike-Time;onEndHit=Magician_SoulStrike-EndHit;onEnd=Magician_SoulStrike-End;Angle=80;Hight=1;AngleSign=true;period=1;duration=60;speed=20;StartLocAdd=0|3|0;EndLocAdd=0|2|0;hitRange=3]
Magician_SoulStrike-Start:
  Action:
  - Hologram[Function=create;m=䂱]
  - Sound[sound=lf2_skillstart12;pitch=1;volume=1;category=PLAYERS]
Magician_SoulStrike-Time:
  Action:
  - Hologram[Function=teleport]
Magician_SoulStrike-EndHit:
  Action:
  - Damage[Type=SKILL_MAGIC_ATTACK;amount=5]
  - Sound[sound=lf2_damge2;pitch=1;volume=1;category=PLAYERS]
  - Hologram[Function=delete]
Magician_SoulStrike-End:
  Action:
  - Damage[Type=SKILL_MAGIC_ATTACK;amount=5]
  - Sound[sound=lf2_damge2;pitch=1;volume=1;category=PLAYERS]
  - Hologram[Function=delete]</code>
  </pre>


  <br/><br/><br/>
</template>

<style scoped>

</style>