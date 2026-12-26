<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl text-red-500">{{ t(['Trigger', '觸發', '触发', 'トリガー', '트리거']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl text-orange-300">{{ t(['The case must match.', '大小寫必須相同。', '大小写必须相同。', '大文字と小文字を区別します。', '대소문자가 같아야 합니다.']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Trigger', '觸發', '触发', 'トリガー', '트리거']) }}</p>

        </th>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>

      </tr>
      </thead>
      <tbody>
      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onAttack</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When attacking.', '當攻擊時。', '当攻击时。', '攻撃したとき。', '공격할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onCrit</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['On a critical hit. (AttributePlus plugin)', '當爆擊時.(AttributePlus 插件)', '当爆击时.(AttributePlus 插件)', 'クリティカルのとき。(AttributePlus プラグイン)', '치명타일 때. (AttributePlus 플러그인)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMagic</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['On a magic attack. (MMOLib)', '當魔法攻擊時。(MMOLib)', '当魔法攻击时。(MMOLib)', '魔法攻撃のとき。(MMOLib)', '마법 공격할 때. (MMOLib)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMCrit</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['On a critical magic attack. (MMOLib)', '當魔法攻擊爆擊時。(MMOLib)', '当魔法攻击爆击时。(MMOLib)', '魔法攻撃がクリティカルのとき。(MMOLib)', '마법 공격이 치명타일 때. (MMOLib)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onAtkMiss</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When an attack fails.', '當攻擊失敗時。', '当攻击失败时。', '攻撃が失敗したとき。', '공격이 실패할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onDamaged</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When attacked.', '被攻擊時。', '被攻击时。', '攻撃を受けたとき。', '공격받을 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onDamagedMiss</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When an attack on you fails.', '被攻擊失敗時。', '被攻击失败时。', '受けた攻撃が失敗したとき。', '받은 공격이 실패할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onRegainHealth</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When health is restored.', '當回血時。', '当回血时。', '体力が回復したとき。', '체력을 회복할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onJoin</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When logging in.', '當登入時。', '当登录时。', 'ログインしたとき。', '접속할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onQuit</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When logging out.', '當登出時。', '当登出时。', 'ログアウトしたとき。', '접속을 종료할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMove</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When moving.', '移動時。', '移动时。', '移動したとき。', '이동할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onSneak</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When sneaking.', '蹲下時。', '蹲下时。', 'しゃがんだとき。', '웅크릴 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onStandup</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When standing up.', '站起來時。', '站起来时。', '立ち上がったとき。', '일어설 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onDeath</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['On death.', '當死亡時。', '当死亡时。', '死亡したとき。', '죽었을 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onKeyFON</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When F is pressed. The first press triggers ON. Resets on logout.', '當按下案件F時，一開始會觸發為ON，登出重新計算。', '当按下案件F时，一开始会触发为ON，登出重新计算。', 'F キーを押したとき。最初は ON になり、ログアウトするとリセットされます。', 'F 키를 누를 때. 처음에는 ON으로 작동하며 접속을 종료하면 초기화됩니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onKeyFOFF</p>

        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When F is pressed again, it triggers OFF. Resets on logout.', '再按下案件F時，觸發為OFF，登出重新計算。', '再按下案件F时，触发为OFF，登出重新计算。', 'もう一度 F キーを押すと OFF になり、ログアウトするとリセットされます。', 'F 키를 다시 누르면 OFF로 작동하며 접속을 종료하면 초기화됩니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onKey1... ~onKey9</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When switching to that hotbar slot. 1~9 from left to right.', '當切換到該物品欄時，從左至右為1~9。', '当切换到该物品栏时，从左至右为1~9。', 'そのホットバースロットに切り替えたとき。左から 1~9 です。', '해당 핫바 칸으로 바꿀 때. 왼쪽부터 1~9입니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onChat</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When chatting.', '當說話時。', '当说话时。', '発言したとき。', '말할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onCommand</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When the /faction cast command is used.', '當輸入/faction cast指令時。', '当输入/faction cast指令时。', '/faction cast コマンドを入力したとき。', '/faction cast 명령어를 입력할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onLevelUp</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When the level increases.', '當等級提升時。', '当等级提升时。', 'レベルが上がったとき。', '레벨이 오를 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onLevelDown</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When the level decreases.', '當等級降低時。', '当等级降低时。', 'レベルが下がったとき。', '레벨이 내려갈 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onExpUp</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When gaining experience.', '當獲得經驗值時。', '当获得经验值时。', '経験値を得たとき。', '경험치를 얻을 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onExpDown</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When losing experience.', '當失去經驗值時。', '当失去经验值时。', '経験値を失ったとき。', '경험치를 잃을 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMobDeath</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a mob dies. (Must be killed by the player)', '當怪物死亡時.(死亡原因必須是該玩家)', '当怪物死亡时.(死亡原因必须是该玩家)', 'モブが死亡したとき。(そのプレイヤーが倒した場合のみ)', '몹이 죽을 때. (해당 플레이어가 죽인 경우만)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~LeftClickAir</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When left-clicking on air.', '左鍵點擊空氣時。', '左键点击空气时。', '空気を左クリックしたとき。', '허공을 왼쪽 클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~LeftClickBlock</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When left-clicking a block.', '左鍵點擊方塊時。', '左键点击方块时。', 'ブロックを左クリックしたとき。', '블록을 왼쪽 클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~RightClickAir</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When right-clicking on air.', '右鍵點擊空氣時。', '右键点击空气时。', '空気を右クリックしたとき。', '허공을 오른쪽 클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~RightClickBlock</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When right-clicking a block.', '右鍵點擊方塊時。', '右键点击方块时。', 'ブロックを右クリックしたとき。', '블록을 오른쪽 클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~PressurePlate</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When stepping on a pressure plate. (Add the world and XYZ coordinates) (Example: ~PressurePlateworld_nether42371-167)', '踩到壓力板時。(必須加上世界和座標XYZ)(例如：~PressurePlateworld_nether42371-167)', '踩到压力板时。(必须加上世界和座标XYZ)(例如：~PressurePlateworld_nether42371-167)', '感圧板を踏んだとき。(ワールドと座標 XYZ が必要です)(例: ~PressurePlateworld_nether42371-167)', '압력판을 밟을 때. (월드와 XYZ 좌표를 붙여야 합니다) (예: ~PressurePlateworld_nether42371-167)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~EqmChange</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When the equipment is changed.', '裝備有變動時。', '装备有变动时。', '装備が変わったとき。', '장비가 바뀔 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onLeverOn</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a lever is turned on. (Add the world and XYZ coordinates) (Example: ~onLeverOnWorld-1071-167)', '當控制桿開啟時。(必須加上世界和座標XYZ)(例如：~onLeverOnWorld-1071-167)', '当控制杆开启时。(必须加上世界和座标XYZ)(例如：~onLeverOnWorld-1071-167)', 'レバーがオンになったとき。(ワールドと座標 XYZ が必要です)(例: ~onLeverOnWorld-1071-167)', '레버가 켜질 때. (월드와 XYZ 좌표를 붙여야 합니다) (예: ~onLeverOnWorld-1071-167)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onLeverOff</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a lever is turned off. (Add the world and XYZ coordinates) (Example: ~onLeverOff302-71-167)', '當控制桿關閉時。(必須加上世界和座標XYZ)(例如：~onLeverOff302-71-167)', '当控制杆关闭时。(必须加上世界和座标XYZ)(例如：~onLeverOff302-71-167)', 'レバーがオフになったとき。(ワールドと座標 XYZ が必要です)(例: ~onLeverOff302-71-167)', '레버가 꺼질 때. (월드와 XYZ 좌표를 붙여야 합니다) (예: ~onLeverOff302-71-167)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onButton</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a button is pressed. (Add the world and XYZ coordinates) (Example: ~onButton-10-71167)', '當按下按鈕時。(必須加上世界和座標XYZ)(例如：~onButton-10-71167)', '当按下按钮时。(必须加上世界和座标XYZ)(例如：~onButton-10-71167)', 'ボタンを押したとき。(ワールドと座標 XYZ が必要です)(例: ~onButton-10-71167)', '버튼을 누를 때. (월드와 XYZ 좌표를 붙여야 합니다) (예: ~onButton-10-71167)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>{{ t(['The features below are not finished yet.', '以下功能尚未完成。', '以下功能尚未完成。', '以下の機能はまだ完成していません。', '아래 기능은 아직 완성되지 않았습니다.']) }}</p>
        </th>
        <td class="px-6 py-4">
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onChangeWorld</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When changing to another world.', '換到別的世界時。', '换到别的世界时。', '別のワールドに移動したとき。', '다른 월드로 이동할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onDropItem</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When dropping an item.', '丟出物品時。', '丢出物品时。', 'アイテムを投げたとき。', '아이템을 버릴 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onFish</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When fishing.', '釣魚時。', '钓鱼时。', '釣りをしたとき。', '낚시할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onHarvestBlock</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When harvesting blocks.', '收穫方塊時。', '收获方块时。', 'ブロックを収穫したとき。', '블록을 수확할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onInteractEntity</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When clicking on an entity.', '點擊實體時。', '点击实体时。', 'エンティティをクリックしたとき。', '엔티티를 클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onInteract</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When clicked.', '點擊時。', '点击时。', 'クリックしたとき。', '클릭할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onRespawn</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When respawning.', '當重生時。', '当重生时。', 'リスポーンしたとき。', '리스폰할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onShearEntity</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When harvesting from an entity.', '對實體採集時。', '对实体采集时。', 'エンティティから採取したとき。', '엔티티에서 채집할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onPotionEffect</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When gaining a potion effect.', '獲得藥水效果時。', '获得药水效果时。', 'ポーション効果を得たとき。', '포션 효과를 얻을 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onShootBow</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When shooting an arrow.', '當射出箭時。', '当射出箭时。', '矢を放ったとき。', '화살을 쏠 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onTarget</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When starting or stopping aiming.', '瞄準或取消瞄準時。', '瞄准或取消瞄准时。', '狙いを定めた、または解除したとき。', '조준하거나 조준을 해제할 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onProjectileHit</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a projectile hits.', '當彈丸擊中物體時。', '当弹丸击中物体时。', '飛び道具が命中したとき。', '발사체가 맞을 때.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white">MythicMobs</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Trigger', '觸發', '触发', 'トリガー', '트리거']) }}</p>

        </th>
        <th scope="col" class="px-6 py-3">
          <p>{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMMobDeath</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a MythicMobs mob dies. (Must be killed by the player)', '當MythicMobs的怪物死亡.(死亡原因必須是該玩家)', '当MythicMobs的怪物死亡.(死亡原因必须是该玩家)', 'MythicMobs のモブが死亡したとき。(そのプレイヤーが倒した場合のみ)', 'MythicMobs 몹이 죽을 때. (해당 플레이어가 죽인 경우만)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMMobDropExp</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a MythicMobs mob drops experience.', '當MythicMobs的怪物掉落經驗。', '当MythicMobs的怪物掉落经验。', 'MythicMobs のモブが経験値を落としたとき。', 'MythicMobs 몹이 경험치를 떨어뜨릴 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMMobDropMoney</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a MythicMobs mob drops money.', '當MythicMobs的怪物掉落金錢。', '当MythicMobs的怪物掉落金钱。', 'MythicMobs のモブがお金を落としたとき。', 'MythicMobs 몹이 돈을 떨어뜨릴 때.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p>~onMMobDropItem</p>
        </th>
        <td class="px-6 py-4">
          <p>{{ t(['When a MythicMobs mob drops an item.', '當MythicMobs的怪物掉落物品。', '当MythicMobs的怪物掉落物品。', 'MythicMobs のモブがアイテムを落としたとき。', 'MythicMobs 몹이 아이템을 떨어뜨릴 때.']) }}</p>
        </td>
      </tr>


      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>