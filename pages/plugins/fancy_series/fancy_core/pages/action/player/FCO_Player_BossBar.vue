<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">BossBar</p>
  <p class="text-2xl text-red-500">{{ t(['Action: BossBar', '動作: Boss欄', '动作: Boss栏', 'アクション: ボスバー', '액션: 보스바']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Show a boss bar', 'Boss欄顯示', 'Boss栏显示', 'ボスバーを表示します', '보스바 표시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['When creating a BossBar, Message, Style and Color are required.', '創BossBar的初始，必須包含Message、Style、Color這三項設置。', '创BossBar的初始，必须包含Message、Style、Color这三项设置。', 'BossBar を新しく作るときは、Message、Style、Color の 3 つが必須です。', 'BossBar를 처음 만들 때는 Message, Style, Color 세 가지 설정이 꼭 필요합니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/action/player/BossBar.png" alt="">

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
          <p class="text-base dark:text-white">Message</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">m</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Set the title of the current BossBar.', '設置當前boss欄的標題。', '设置当前boss栏的标题。', 'ボスバーのタイトルを設定します。', '보스바의 제목을 설정합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Style</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Set the style of this BossBar.', '設置這個boss欄的樣式。', '设置这个boss栏的样式。', 'ボスバーのスタイルを設定します。', '보스바의 스타일을 설정합니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['SOLID, SEGMENTED_6, SEGMENTED_10, SEGMENTED_12, SEGMENTED_20', 'SOLID(1個部分)、SEGMENTED_6(6個部分)、SEGMENTED_10(10個部分)、SEGMENTED_12(12個部分)、SEGMENTED_20(20個部分)', 'SOLID(1个部分)、SEGMENTED_6(6个部分)、SEGMENTED_10(10个部分)、SEGMENTED_12(12个部分)、SEGMENTED_20(20个部分)', 'SOLID(分割なし)、SEGMENTED_6(6 分割)、SEGMENTED_10(10 分割)、SEGMENTED_12(12 分割)、SEGMENTED_20(20 分割)', 'SOLID(분할 없음), SEGMENTED_6(6칸), SEGMENTED_10(10칸), SEGMENTED_12(12칸), SEGMENTED_20(20칸)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Color</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Set the color of this BossBar.', '設置這個boss欄的顏色。', '设置这个boss栏的颜色。', 'ボスバーの色を設定します。', '보스바의 색상을 설정합니다.']) }}</p>
          <p class="text-base dark:text-white">{{ t(['BLUE, GREEN, PINK, PURPLE, RED, WHITE, YELLOW', 'BLUE(藍色)、GREEN(綠色)、PINK(粉紅色)、PURPLE(紫色)、RED(紅色)、WHITE(白色)、YELLOW(黃色)', 'BLUE(蓝色)、GREEN(绿色)、PINK(粉红色)、PURPLE(紫色)、RED(红色)、WHITE(白色)、YELLOW(黄色)', 'BLUE(青)、GREEN(緑)、PINK(ピンク)、PURPLE(紫)、RED(赤)、WHITE(白)、YELLOW(黄)', 'BLUE(파랑), GREEN(초록), PINK(분홍), PURPLE(보라), RED(빨강), WHITE(하양), YELLOW(노랑)']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Progress</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Set the progress of the BossBar. This parameter must be between 1.0 (full) and 0.0 (empty).', '設置該boss欄的進度。這個參數必須是1.0（滿）到0.0（空）這兩個數字之間。', '设置该boss栏的进度。这个参数必须是1.0（满）到0.0（空）这两个数字之间。', 'ボスバーの進行度を設定します。1.0(満タン)から 0.0(空)の間の数値にしてください。', '보스바의 진행도를 설정합니다. 1.0(가득 참)에서 0.0(비어 있음) 사이의 숫자여야 합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">1</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Flag</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-orange-300">CREATE_FOG</p>
          <p class="text-base dark:text-white">{{ t(['Create fog in the world where the boss bar is shown.', '在血條所在的世界產生迷霧', '在血条所在的世界产生迷雾', 'ボスバーがあるワールドに霧を発生させます', '보스바가 있는 월드에 안개를 만듭니다']) }}</p>
          <p class="text-base dark:text-orange-300">DARKEN_SKY</p>
          <p class="text-base dark:text-white">{{ t(['The Wither boss bar effect. (The sky darkens during the fight)', '凋零血條的屬性（戰鬥時天空會變暗）', '凋零血条的属性（战斗时天空会变暗）', 'ウィザーのボスバーの属性(戦闘中に空が暗くなります)', '위더 보스바의 속성(전투 중 하늘이 어두워집니다)']) }}</p>
          <p class="text-base dark:text-orange-300">PLAY_BOSS_MUSIC</p>
          <p class="text-base dark:text-white">{{ t(['The Ender Dragon boss bar effect. Plays the Ender Dragon music.', '末影龍的血條屬性，告訴客戶端該播放打末影龍時候的BGM', '末影龙的血条属性，告诉客户端该播放打末影龙时候的BGM', 'エンダードラゴンのボスバーの属性。エンダードラゴン戦の BGM を再生します', '엔더 드래곤 보스바의 속성. 엔더 드래곤 전투 BGM을 재생합니다']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['None', '無', '无', 'なし', '없음']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Delete</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Delete the BossBar.', '刪除Boss欄。', '删除Boss栏。', 'ボスバーを削除します。', '보스바를 삭제합니다.']) }}</p>
        </td>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">false</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-3xl text-red-500 pt-10">{{ t(['Examples', '範例', '示例', '例', '예시']) }}</p>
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


  <br/><br/><br/>
</template>

<style scoped>

</style>