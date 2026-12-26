<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">How to make skills?</p>
  <p class="text-4xl dark:text-white">{{ t(['How to make a skill', '如何製作技能?', '如何制作技能?', 'スキルの作り方', '스킬을 만드는 방법']) }}</p>

  <p class="text-2xl dark:text-white mt-5">{{ t(['Skill configuration files are in Class/Skill.', '技能設定文件在Class/Skill裡面。', '技能设置文件在Class/Skill里面。', 'スキルの設定ファイルは Class/Skill にあります。', '스킬 설정 파일은 Class/Skill에 있습니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/teach/custom_display_teach_2.png" alt="">
</template>

<style scoped>

</style>