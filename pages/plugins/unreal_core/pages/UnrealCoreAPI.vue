<script setup lang="ts">

import UCP_API_Install from "~/pages/plugins/unreal_core/pages/api/UCP_API_Install.vue";
import UCP_API_GUI from "~/pages/plugins/unreal_core/pages/api/UCP_API_GUI.vue";
import UCP_API_HUD from "~/pages/plugins/unreal_core/pages/api/UCP_API_HUD.vue";
import UCP_API_Audio from "~/pages/plugins/unreal_core/pages/api/UCP_API_Audio.vue";
import UCP_API_Util from "~/pages/plugins/unreal_core/pages/api/UCP_API_Util.vue";

const { t } = useLang()
const currentPath = ref(0)
const setView = (data: number) => {
  currentPath.value = data;
}

const currentView = computed(() => {
  const aaa = [UCP_API_Install, UCP_API_GUI, UCP_API_HUD, UCP_API_Audio, UCP_API_Util]

  return aaa[currentPath.value] || UCP_API_Install
})
</script>

<template>
  <h1>API 1.0.x</h1>
  <p class="callout">{{ t(['These examples were written for UnrealCore 1.0.x. The classes were moved in 2.0, so they do not compile against newer versions.', '這些範例是為 UnrealCore 1.0.x 寫的。2.0 已經調整類別位置，不能直接用在新版。', '这些示例是为 UnrealCore 1.0.x 写的。2.0 已经调整类的位置，不能直接用在新版。']) }}</p>
  <div class="flex justify-center">
    <div class="inline-flex rounded-md shadow-sm bg-gray-800">
      <a href="#" @click.prevent="setView(0)" :aria-current="currentPath === 0 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        Install
      </a>
      <a href="#" @click.prevent="setView(1)" :aria-current="currentPath === 1 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-r border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        GUI
      </a>
      <a href="#" @click.prevent="setView(2)" :aria-current="currentPath === 2 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-r border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        HUD
      </a>
      <a href="#" @click.prevent="setView(3)" :aria-current="currentPath === 3 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-r border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        Audio
      </a>
      <a href="#" @click.prevent="setView(4)" :aria-current="currentPath === 4 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        Util
      </a>
    </div>
  </div>

  <component :is="currentView" />
</template>

<style scoped>

</style>