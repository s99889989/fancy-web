<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-2xl dark:text-white">{{ t(['Enchantments', '附魔', '附魔', 'エンチャント', '마법 부여']) }}</p>
  <hr class="h-px my-8 bg-gray-200 border-0 dark:bg-gray-700">
  <p class="text-2xl dark:text-white">{{ t(['Tools', '工具', '工具', 'ツール', '도구']) }}</p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Enchantment', '附魔名稱', '附魔名称', 'エンチャント名', '마법 부여 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">efficiency</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Efficiency', '效率', '效率', '効率強化', '효율']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">silk_touch</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Silk Touch', '絲綢之觸', '丝绸之触', 'シルクタッチ', '섬세한 손길']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">unbreaking</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Unbreaking', '耐久', '耐久', '耐久力', '내구성']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">fortune</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Fortune', '幸運', '幸运', '幸運', '행운']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">luck_of_the_sea</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Luck of the Sea', '海洋的祝福', '海洋的祝福', '宝釣り', '바다의 행운']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">lure</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Lure', '魚餌', '鱼饵', '入れ食い', '미끼']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">mending</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Mending', '修補', '修补', '修繕', '수선']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">vanishing_curse</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Curse of Vanishing', '消失詛咒', '消失诅咒', '消滅の呪い', '소실 저주']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

  <p class="text-2xl dark:text-white"></p>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg py-5">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Enchantment', '附魔名稱', '附魔名称', 'エンチャント名', '마법 부여 이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">protection</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Protection', '保護', '保护', 'ダメージ軽減', '보호']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">fire_protection</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Fire Protection', '火焰保護', '火焰保护', '火炎耐性', '화염으로부터 보호']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">feather_falling</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Feather Falling', '輕盈', '轻盈', '落下耐性', '가벼운 착지']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">blast_protection</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Blast Protection', '爆炸保護', '爆炸保护', '爆発耐性', '폭발로부터 보호']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">projectile_protection</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Projectile Protection', '投射物保護', '投射物保护', '飛び道具耐性', '발사체로부터 보호']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">respiration</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Respiration', '水中呼吸', '水中呼吸', '水中呼吸', '호흡']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">aqua_affinity</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Aqua Affinity', '親水性', '亲水性', '水中採掘', '친수성']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">thorns</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Thorns', '尖刺', '尖刺', '棘の鎧', '가시']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">depth_strider</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Depth Strider', '深海漫遊', '深海漫游', '水中歩行', '물갈퀴']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">frost_walker</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Frost Walker', '冰霜行者', '冰霜行者', '氷渡り', '차가운 걸음']) }}</p>
        </td>
      </tr>
      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">binding_curse</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Curse of Binding', '綁定詛咒', '绑定诅咒', '束縛の呪い', '귀속 저주']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">soul_speed</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Soul Speed', '靈魂疾走', '灵魂疾走', 'ソウルスピード', '영혼 가속']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">sharpness</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Sharpness', '鋒利', '锋利', 'ダメージ増加', '날카로움']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">smite</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Smite', '不死剋星', '不死克星', 'アンデッド特効', '강타']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">bane_of_arthropods</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Bane of Arthropods', '截肢剋星', '截肢克星', '虫特効', '살충']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">knockback</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Knockback', '擊退', '击退', 'ノックバック', '밀치기']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">fire_aspect</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Fire Aspect', '燃燒', '燃烧', '火属性', '발화']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">looting</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Looting', '掠奪', '掠夺', 'ドロップ増加', '약탈']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">sweeping</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Sweeping Edge', '橫掃之刃', '横扫之刃', '範囲ダメージ増加', '휩쓸기']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">unbreaking</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Unbreaking', '耐久', '耐久', '耐久力', '내구성']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">power</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Power', '強力', '强力', '射撃ダメージ増加', '힘']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">punch</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Punch', '衝擊', '冲击', 'パンチ', '밀어내기']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">flame</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Flame', '火焰', '火焰', 'フレイム', '화염']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">infinity</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Infinity', '無限', '无限', '無限', '무한']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">loyalty</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Loyalty', '忠誠', '忠诚', '忠誠', '충성']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">impaling</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Impaling', '魚叉', '鱼叉', '水生特効', '찌르기']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">riptide</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Riptide', '波濤', '波涛', '激流', '급류']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">channeling</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Channeling', '喚雷', '唤雷', '召雷', '집전']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">multishot</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Multishot', '分裂箭矢', '分裂箭矢', '拡散', '다중 발사']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">quick_charge</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Quick Charge', '快速上弦', '快速上弦', '高速装填', '빠른 장전']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">piercing</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Piercing', '貫穿', '贯穿', '貫通', '관통']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">mending</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Mending', '修補', '修补', '修繕', '수선']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">vanishing_curse</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['Curse of Vanishing', '消失詛咒', '消失诅咒', '消滅の呪い', '소실 저주']) }}</p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>