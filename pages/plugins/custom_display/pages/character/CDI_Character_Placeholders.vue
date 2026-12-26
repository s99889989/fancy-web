<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Placeholders', '佔位符', '占位符', 'プレースホルダー', '플레이스홀더']) }}</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Placeholders', '自訂字符', '占位符', 'プレースホルダー', '플레이스홀더']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Placeholders for the CustomDisplay plugin.', '這裡為CustomDisplay插件專用的佔位符。', '这里为CustomDisplay插件专用的占位符。', 'CustomDisplay プラグイン専用のプレースホルダーです。', 'CustomDisplay 플러그인 전용 플레이스홀더입니다.']) }}</p>

  <p class="text-3xl text-red-500 mt-10">{{ t(['Targets', '目標', '目标', 'ターゲット', '대상']) }}</p>
  <p class="text-2xl text-red-500 mt-5">{{ t(['Target selection', '目標選擇', '目标选择', 'ターゲットの選択', '대상 선택']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">&lt;cd_target</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Refers to the target.', '針對目標。', '针对目标。', '対象を指します。', '대상에게 적용됩니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">&lt;cd_self</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Refers to yourself.', '針對自己。', '针对自己。', '自分を指します。', '자신에게 적용됩니다.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>


  <p class="text-2xl text-red-500 mt-5">{{ t(['Basic attributes', '基礎屬性', '基础属性', '基本属性', '기본 속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_name></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Name.', '名稱。', '名称。', '名前。', '이름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_uuid></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">UUID。</p>
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_height></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Height.', '身高。', '身高。', '身長。', '키.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_nowhealth></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current health.', '目前的血量。', '目前的血量。', '現在の体力。', '현재 체력.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_maxhealth></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum health.', '最高血量。', '最高血量。', '最大体力。', '최대 체력.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Entity type.', '生物類型。', '生物类型。', 'エンティティの種類。', '엔티티 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_biome></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The current biome.', '所在的生態域。', '所在的生态域。', '現在いるバイオーム。', '현재 있는 생물 군계.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_world></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The current world.', '所在的世界。', '所在的世界。', '現在いるワールド。', '현재 있는 월드.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_loc_x></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['X coordinate in the world.', '所在世界的x座標。', '所在世界的x座标。', 'ワールドの X 座標。', '월드의 X 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_loc_y></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Y coordinate in the world.', '所在世界的y座標。', '所在世界的y座标。', 'ワールドの Y 座標。', '월드의 Y 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_loc_z></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Z coordinate in the world.', '所在世界的z座標。', '所在世界的z座标。', 'ワールドの Z 座標。', '월드의 Z 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_vec_x></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['X value of the vector.', '向量x座標。', '向量x座标。', 'ベクトルの X 座標。', '벡터의 X 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_vec_y></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Y value of the vector.', '向量y座標。', '向量y座标。', 'ベクトルの Y 座標。', '벡터의 Y 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_vec_z></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Z value of the vector.', '向量z座標。', '向量z座标。', 'ベクトルの Z 座標。', '벡터의 Z 좌표.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_attack_number></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The attack number. (Shows miss when it fails)', '攻擊的數字。(如果失敗會顯示miss)', '攻击的数字。(如果失败会显示miss)', '与えたダメージの数値。(失敗すると miss と表示されます)', '공격한 피해 수치. (실패하면 miss로 표시됩니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_base_damaged_number></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The number of the damage taken.', '被攻擊的數字。', '被攻击的数字。', '受けたダメージの数値。', '공격받은 피해 수치.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">{{ t(['Mob attributes', '生物屬性', '生物属性', 'モブの属性', '생물 속성']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_attribute_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The entity\'s attribute. (Example: _attribute_max_health>)', '實體的屬性。(範例 _attribute_max_health>)', '实体的属性。(示例 _attribute_max_health>)', 'エンティティの属性。(例: _attribute_max_health>)', '엔티티의 속성. (예: _attribute_max_health>)']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">{{ t(['Player', '玩家', '玩家', 'プレイヤー', '플레이어']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_enchants_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Enchantment level. (The total of armor and both hands) (Example: _enchants_arrow_damage>)', '附魔等級。(會以裝備和正副手的加總來算)(範例 _enchants_arrow_damage>)', '附魔等级。(会以装备和正副手的加总来算)(示例 _enchants_arrow_damage>)', 'エンチャントレベル。(装備と両手の合計)(例: _enchants_arrow_damage>)', '마법 부여 레벨. (장비와 양손의 합계) (예: _enchants_arrow_damage>)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_equipment_type_mainhand></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the item in the main hand.', '主手裝備類型。', '主手装备类型。', 'メインハンドの装備の種類。', '주 손 장비 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_last_chat></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The last chat message.', '最後一句說的話。', '最后一句说的话。', '最後に発言した内容。', '마지막으로 한 말.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_cast_command></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The last keyword used with the cast command. (/cd cast keyword)', '最後輸入的cast指令關鍵字。(/cd cast 關鍵字)', '最后输入的cast指令关键字。(/cd cast 关键字)', '最後に入力した cast コマンドのキーワード。(/cd cast キーワード)', '마지막으로 입력한 cast 명령어 키워드. (/cd cast 키워드)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_kill_mob_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the last mob killed.', '最後殺死的怪物類型。', '最后杀死的怪物类型。', '最後に倒したモブの種類。', '마지막으로 처치한 몹 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_kill_mythic_mob_id></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['ID of the last MythicMobs mob killed.', '最後殺死的MythicMobs怪物ID。', '最后杀死的MythicMobs怪物ID。', '最後に倒した MythicMobs モブの ID。', '마지막으로 처치한 MythicMobs 몹의 ID.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_kill_mythic_mob_money></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Money from the last MythicMobs mob killed.', '最後殺死的MythicMobs怪物獲得的錢。', '最后杀死的MythicMobs怪物获得的钱。', '最後に倒した MythicMobs モブから得たお金。', '마지막으로 처치한 MythicMobs 몹에게서 얻은 돈.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_kill_mythic_mob_exp></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Experience from the last MythicMobs mob killed.', '最後殺死的MythicMobs怪物獲得的經驗。', '最后杀死的MythicMobs怪物获得的经验。', '最後に倒した MythicMobs モブから得た経験値。', '마지막으로 처치한 MythicMobs 몹에게서 얻은 경험치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_kill_mythic_mob_item></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Item from the last MythicMobs mob killed.', '最後殺死的MythicMobs怪物獲得的物品。', '最后杀死的MythicMobs怪物获得的物品。', '最後に倒した MythicMobs モブから得たアイテム。', '마지막으로 처치한 MythicMobs 몹에게서 얻은 아이템.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_up_exp_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the last experience gained.', '最後增加經驗的經驗類型。', '最后增加经验的经验类型。', '最後に増えた経験値の種類。', '마지막으로 증가한 경험치 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_down_exp_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the last experience lost.', '最後減少經驗的經驗類型。', '最后减少经验的经验类型。', '最後に減った経験値の種類。', '마지막으로 감소한 경험치 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_change_exp_amount></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Amount of the last experience change.', '最後改變的經驗值量。', '最后改变的经验值量。', '最後に変化した経験値の量。', '마지막으로 변한 경험치 양.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_up_level_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the last level gained.', '最後升等的類型。', '最后升等的类型。', '最後に上がったレベルの種類。', '마지막으로 오른 레벨 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_down_level_type></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Type of the last level lost.', '最後降等的類型。', '最后降等的类型。', '最後に下がったレベルの種類。', '마지막으로 내려간 레벨 종류.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_player_item_amount_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Number of the item carried. (Only items made with CustomDisplay)', '物品在身上的數量。(限定CustomDisplay製作的物品)', '物品在身上的数量。(限定CustomDisplay制作的物品)', '所持しているアイテムの数。(CustomDisplay で作成したアイテムのみ)', '소지한 아이템 수. (CustomDisplay로 만든 아이템만)']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">{{ t(['Class attributes', '職業屬性', '职业属性', 'クラスステータス', '클래스 능력치']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_name></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Class name.', '職業名稱。', '职业名称。', 'クラス名。', '클래스 이름.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_nowmana></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Current mana.', '目前魔量。', '目前魔量。', '現在のマナ。', '현재 마나.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_maxmana></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Maximum mana.', '最高魔量。', '最高魔量。', '最大マナ。', '최대 마나.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_level_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Level and experience.', '等級和經驗值。', '等级和经验值。', 'レベルと経験値。', '레벨과 경험치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_point_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Points.', '點數。', '点数。', 'ポイント。', '포인트.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_attr_point_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Attribute points.', '屬性點數。', '属性点数。', 'ステータスポイント。', '능력치 포인트.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_attr_stats_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Stats.', '狀態屬性。', '状态属性。', '状態ステータス。', '상태 능력치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_eqm_stats_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Equipment attributes.', '裝備屬性。', '装备属性。', '装備ステータス。', '장비 능력치.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_skill_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Skill level.', '技能等級。', '技能等级。', 'スキルレベル。', '스킬 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_bind_name_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Name of the bound skill. (1~8)', '綁定的技能名稱。(1~8)', '绑定的技能名称。(1~8)', '割り当てたスキルの名前。(1~8)', '지정한 스킬 이름. (1~8)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_bind_use_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Use level of the bound skill. (1~8)', '綁定的使用等級。(1~8)', '绑定的使用等级。(1~8)', '割り当てたスキルの使用レベル。(1~8)', '지정한 스킬의 사용 레벨. (1~8)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_class_core_attr_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Core attributes.', '核心屬性。', '核心属性。', 'コアステータス。', '핵심 능력치.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">MythicMobs</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_mythic_id></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The MythicMobs ID.', 'MythicMob的ID。', 'MythicMob的ID。', 'MythicMobs の ID。', 'MythicMobs ID.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_mythic_level></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['MythicMobs level.', 'MythicMobs等級。', 'MythicMobs等级。', 'MythicMobs のレベル。', 'MythicMobs 레벨.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_mythic_faction></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['MythicMobs faction.', 'MythicMobs派系。', 'MythicMobs派系。', 'MythicMobs の派閥。', 'MythicMobs 진영.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_mythic_class_stats_*></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Custom attributes of the mob.', '怪物的自訂屬性。', '怪物的自定义属性。', 'モブのカスタム属性。', '몹의 사용자 지정 속성.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">ModelEngine</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_modelengine_id></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The ModelEngine model ID used.', '使用的ModelEngine模型ID。', '使用的ModelEngine模型ID。', '使用している ModelEngine のモデル ID。', '사용 중인 ModelEngine 모델 ID.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_modelengine_eye_hight></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Eye height. (Returns the mob\'s height if it is not a ModelEngine mob)', '眼睛高度。(如果不是ModelEngine生物會回傳生物身高)', '眼睛高度。(如果不是ModelEngine生物会回传生物身高)', '目の高さ。(ModelEngine のモブでない場合は身長を返します)', '눈높이. (ModelEngine 몹이 아니면 키를 반환합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_modelengine_hit_hight></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['HitBox height. (Returns the mob\'s height if it is not a ModelEngine mob)', 'HitBox高度。(如果不是ModelEngine生物會回傳生物身高)', 'HitBox高度。(如果不是ModelEngine生物会回传生物身高)', 'HitBox の高さ。(ModelEngine のモブでない場合は身長を返します)', 'HitBox 높이. (ModelEngine 몹이 아니면 키를 반환합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">_modelengine_hit_width></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['HitBox width.', 'HitBox寬度。', 'HitBox宽度。', 'HitBox の幅。', 'HitBox 너비.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl text-red-500 mt-5">{{ t(['Other', '其它', '其它', 'その他', '기타']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Placeholder name', '佔位符名稱', '占位符名称', 'プレースホルダー名', '플레이스홀더 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">&lt;cd_other_math_random_#></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Random number.', '亂數。', '随机数。', '乱数。', '난수.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">&lt;cd_other_damaged_number></p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Damage taken with no attacker.', '無攻擊者的被攻擊傷害。', '无攻击者的被攻击伤害。', '攻撃者のいないダメージ。', '공격자 없이 받은 피해.']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <br/><br/><br/>

</template>

<style scoped>

</style>