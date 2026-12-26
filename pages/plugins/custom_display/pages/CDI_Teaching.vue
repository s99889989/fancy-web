<script setup lang="ts">
import {useCustomDisplayPages} from "~/stores/plugins/custom_display/useCustomDisplayPages";
const customDisplayPages = useCustomDisplayPages();
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">{{ t(['Tutorials', '教學', '教学', 'チュートリアル', '튜토리얼']) }}</p>

  <p @click="customDisplayPages.setPage('CDI_Teach_Class')" @keydown.enter="customDisplayPages.setPage('CDI_Teach_Class')" data-doc-link role="link" tabindex="0" class="text-2xl dark:text-white mt-5">{{ t(['How to make a class', '如何製作一個職業?', '如何制作一个职业?', 'クラスの作り方', '클래스를 만드는 방법']) }}</p>
  <p @click="customDisplayPages.setPage('CDI_Teach_Skill')" @keydown.enter="customDisplayPages.setPage('CDI_Teach_Skill')" data-doc-link role="link" tabindex="0" class="text-2xl dark:text-white">{{ t(['How to make a skill', '如何製作技能?', '如何制作技能?', 'スキルの作り方', '스킬을 만드는 방법']) }}</p>
</template>

<style scoped>

</style>