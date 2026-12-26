<script setup lang="ts">
const { t } = useLang()
</script>

<template>
  <p class="text-4xl dark:text-white">Action</p>

  <p class="text-3xl text-red-500 mt-5">{{ t(['Action', '動作', '动作', 'アクション', '액션']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['The action files loaded by the main settings.', '主要設定會讀取的動作文件。', '主要设置会读取的动作文件。', 'メイン設定が読み込むアクションファイルです。', '메인 설정이 읽는 액션 파일입니다.']) }}</p>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_1.png" alt="">

  <p class="text-3xl text-red-500 mt-10">{{ t(['Examples', '內容範例', '内容示例', '内容の例', '내용 예시']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Usually only the Action action is used, to run what is set under Action.', '通常只會使用Action動作，來觸發Action那邊的設定。', '通常只会使用Action动作，来触发Action那边的设置。', '通常は Action アクションだけを使い、Action 側の設定を実行します。', '보통 Action 액션만 사용해 Action 쪽 설정을 실행합니다.']) }}</p>
  <p class="text-2xl dark:text-white">{{ t(['Using other actions directly, such as Sound, is not recommended.', '不建議直接使用其他動作，例如Sound...', '不建议直接使用其他动作，例如Sound...', 'Sound などほかのアクションを直接使うことはおすすめしません。', 'Sound 같은 다른 액션을 직접 쓰는 것은 권장하지 않습니다.']) }}</p>
  <pre class=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
    <code class="dark:text-white">Action:
- Action[a=AttackDisplayUp] ~onAttack</code>
  </pre>
  <img loading="lazy" class="w-100" src="/plugins/custom_display/class/custom_display_class_2.png" alt="">
  <br/><br/><br/>
</template>

<style scoped>

</style>