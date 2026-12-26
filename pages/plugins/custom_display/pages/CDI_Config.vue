<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Configuration', '設定', '设置', '設定', '설정']) }}</p>

  <p class="text-2xl dark:text-white">{{ t(['The main settings.', '主要的一些設定。', '主要的一些设置。', '主な設定です。', '주요 설정입니다.']) }}</p>


  <p class="text-3xl text-red-500 mt-10">{{ t(['Attack detection core', '攻擊判斷核心', '攻击判断核心', '攻撃判定のコア', '공격 판정 코어']) }}</p>

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
      <thead class="text-xs text-gray-700 bg-gray-50 dark:bg-gray-700 dark:text-gray-400">

      <tr>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Name', '名稱', '名称', '名前', '이름']) }}</p>
        </th>
        <th scope="col" class="px-6 py-3">
          <p class="text-base dark:text-white">{{ t(['Description', '描述', '描述', '説明', '설명']) }}</p>
        </th>
      </tr>

      </thead>
      <tbody>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">Default</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['The most basic detection method.', '最基礎的核心判斷方式。', '最基础的核心判断方式。', '最も基本的な判定方法です。', '가장 기본적인 판정 방식입니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">MMOLib</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use MMOItems without MMOCore. (This cannot detect critical hits accurately)', '如果使用MMOItems，沒有使用MMOCore的情況。(此方法不能準確判斷暴擊)', '如果使用MMOItems，没有使用MMOCore的情况。(此方法不能准确判断暴击)', 'MMOItems を使い、MMOCore を使わない場合。(この方法ではクリティカルを正確に判定できません)', 'MMOItems를 쓰고 MMOCore는 쓰지 않는 경우. (이 방식은 치명타를 정확히 판정하지 못합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">MMOCore</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use MMOCore. (This cannot detect critical hits accurately)', '如果有使用MMOCore的情況。(此方法不能準確判斷暴擊)', '如果有使用MMOCore的情况。(此方法不能准确判断暴击)', 'MMOCore を使う場合。(この方法ではクリティカルを正確に判定できません)', 'MMOCore를 쓰는 경우. (이 방식은 치명타를 정확히 판정하지 못합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">AttributePlus</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use AttributePlus.', '如果有使用AttributePlus的情況。', '如果有使用AttributePlus的情况。', 'AttributePlus を使う場合。', 'AttributePlus를 쓰는 경우.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">SkillAPI</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use SkillAPI.', '如果有使用SkillAPI的情況。', '如果有使用SkillAPI的情况。', 'SkillAPI を使う場合。', 'SkillAPI를 쓰는 경우.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">SkillAPI_MMOLib</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use SkillAPI and MMOLib.', '如果有使用SkillAPI和MMOLib的情況。', '如果有使用SkillAPI和MMOLib的情况。', 'SkillAPI と MMOLib を使う場合。', 'SkillAPI와 MMOLib를 쓰는 경우.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CrackShot</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use CrackShot.', '如果有使用CrackShot的情況。', '如果有使用CrackShot的情况。', 'CrackShot を使う場合。', 'CrackShot을 쓰는 경우.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CDMMOLib</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['MMOLib has no critical hit detection, so a modified MMOLib is provided that detects them accurately.', '因為MMOLib本身沒有暴擊判斷，所以出個MMOLib的修改版，可以準確地判定暴擊。', '因为MMOLib本身没有暴击判断，所以出个MMOLib的修改版，可以准确地判定暴击。', 'MMOLib にはクリティカル判定がないため、正確に判定できる MMOLib の改造版を用意しています。', 'MMOLib에는 치명타 판정이 없어, 정확히 판정할 수 있는 MMOLib 수정판을 제공합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">MythicLib</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use MMOItems without MMOCore. (This cannot detect critical hits accurately)', '如果使用MMOItems，沒有使用MMOCore的情況。(此方法不能準確判斷暴擊)', '如果使用MMOItems，没有使用MMOCore的情况。(此方法不能准确判断暴击)', 'MMOItems を使い、MMOCore を使わない場合。(この方法ではクリティカルを正確に判定できません)', 'MMOItems를 쓰고 MMOCore는 쓰지 않는 경우. (이 방식은 치명타를 정확히 판정하지 못합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">MythicLib_MMOCore</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use MMOCore. (This cannot detect critical hits accurately)', '如果有使用MMOCore的情況。(此方法不能準確判斷暴擊)', '如果有使用MMOCore的情况。(此方法不能准确判断暴击)', 'MMOCore を使う場合。(この方法ではクリティカルを正確に判定できません)', 'MMOCore를 쓰는 경우. (이 방식은 치명타를 정확히 판정하지 못합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">MythicLib_SkillAPI</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['If you use SkillAPI and MMOLib. (This cannot detect critical hits accurately)', '如果有使用SkillAPI和MMOLib的情況。(此方法不能準確判斷暴擊)', '如果有使用SkillAPI和MMOLib的情况。(此方法不能准确判断暴击)', 'SkillAPI と MMOLib を使う場合。(この方法ではクリティカルを正確に判定できません)', 'SkillAPI와 MMOLib를 쓰는 경우. (이 방식은 치명타를 정확히 판정하지 못합니다)']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CDMythicLib</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white">{{ t(['MythicLib has no critical hit detection, so a modified MythicLib is provided that detects them accurately.', '因為MythicLib本身沒有暴擊判斷，所以出個MythicLib的修改版，可以準確地判定暴擊。', '因为MythicLib本身没有暴击判断，所以出个MythicLib的修改版，可以准确地判定暴击。', 'MythicLib にはクリティカル判定がないため、正確に判定できる MythicLib の改造版を用意しています。', 'MythicLib에는 치명타 판정이 없어, 정확히 판정할 수 있는 MythicLib 수정판을 제공합니다.']) }}</p>
        </td>
      </tr>

      <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
        <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
          <p class="text-base dark:text-white">CustomCore</p>
        </th>
        <td class="px-6 py-4">
          <p class="text-base dark:text-white"></p>
          <p class="text-base dark:text-white"></p>
        </td>
      </tr>

      </tbody>
    </table>
  </div>

</template>

<style scoped>

</style>