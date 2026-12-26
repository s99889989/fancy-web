<script setup lang="ts">
const { t } = useLang()
</script>

<template>

  <p class="text-4xl dark:text-white">How to make a class?</p>
  <p class="text-4xl dark:text-white">{{ t(['How to make a class', '如何製作一個職業?', '如何制作一个职业?', 'クラスの作り方', '클래스를 만드는 방법']) }}</p>

  <p class="text-2xl dark:text-white mt-5">{{ t(['Class configuration files are in the Class/Main folder.', '職業的設定檔案在資料夾Class/Main裡面。', '职业的配置文件案在文件夹Class/Main里面。', 'クラスの設定ファイルは Class/Main フォルダーにあります。', '클래스 설정 파일은 Class/Main 폴더에 있습니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/teach/custom_display_teach_1.png" alt="">

  <p class="text-2xl dark:text-white mt-5">{{ t(['The name on the first line must be the same as the file name.', '第一行的名稱必須和文件名稱相同。', '第一行的名称必须和文件名称相同。', '1 行目の名前はファイル名と同じにする必要があります。', '첫 줄의 이름은 파일 이름과 같아야 합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Class_Name is the display name of the class.', 'Class_Name為Class的顯示名稱。', 'Class_Name为Class的显示名称。', 'Class_Name は Class の表示名です。', 'Class_Name은 Class의 표시 이름입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Action is the action file to run.', 'Action為執行的動作文件。', 'Action为执行的动作文件。', 'Action は実行するアクションファイルです。', 'Action은 실행할 액션 파일입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Level is the level types the class has.', 'Level為擁有的等級類型。', 'Level为拥有的等级类型。', 'Level は所持するレベルの種類です。', 'Level은 보유한 레벨 종류입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Point is the points.', 'Point為點數。', 'Point为点数。', 'Point はポイントです。', 'Point는 포인트입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Attributes_Point is the attribute points.', 'Attributes_Point為屬性點數。', 'Attributes_Point为属性点数。', 'Attributes_Point はステータスポイントです。', 'Attributes_Point는 능력치 포인트입니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Attributes_Stats is the attribute stats, usually for fixed values.', 'Attributes_Stats為屬性狀態，通常用在固定值的屬性。', 'Attributes_Stats为属性状态，通常用在固定值的属性。', 'Attributes_Stats はステータスで、通常は固定値の属性に使います。', 'Attributes_Stats는 능력치 상태로, 보통 고정값 속성에 사용합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Equipment_Stats is the equipment stats, used to read lore values on equipment.', 'Equipment_Stats為裝備屬性，用為讀取裝備上的Lore值。', 'Equipment_Stats为装备属性，用为读取装备上的Lore值。', 'Equipment_Stats は装備ステータスで、装備の Lore の値を読み取るために使います。', 'Equipment_Stats는 장비 능력치로, 장비의 Lore 값을 읽는 데 사용합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Skills are skills that can be upgraded and bound to 1~9.', 'Skills為可升級和綁定到1~9上的技能。', 'Skills为可升级和绑定到1~9上的技能。', 'Skills は強化でき、1~9 に割り当てられるスキルです。', 'Skills는 강화하고 1~9에 지정할 수 있는 스킬입니다.']) }}</p>


</template>

<style scoped>

</style>