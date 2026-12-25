<script setup lang="ts">



import FGU_API_ModGUI from "~/pages/plugins/fancy_series/fancy_gui/pages/api/FGU_API_ModGUI.vue";
import FGU_API_ModHUD from "~/pages/plugins/fancy_series/fancy_gui/pages/api/FGU_API_ModHUD.vue";
import FGU_API_ModPlayerRender from "~/pages/plugins/fancy_series/fancy_gui/pages/api/FGU_API_ModPlayerRender.vue";

const currentPath = ref(0)

const setView = (data: number) => {
  currentPath.value = data;
}

const currentView = computed(() => {
  const aaa = [FGU_API_ModGUI,  FGU_API_ModHUD, FGU_API_ModPlayerRender ]

  return aaa[currentPath.value] || FGU_API_ModGUI
})

</script>

<template>
  <div class="flex justify-center">
    <div class="inline-flex rounded-md shadow-sm bg-gray-800">
      <a href="#" @click.prevent="setView(0)" :aria-current="currentPath === 0 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        ModGUI
      </a>
      <a href="#" @click.prevent="setView(1)" :aria-current="currentPath === 1 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        ModHUD
      </a>
      <a href="#" @click.prevent="setView(2)" :aria-current="currentPath === 2 ? 'page' : undefined" class="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-md hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-blue-500 dark:focus:text-white">
        ModPlayerRender
      </a>
    </div>
  </div>

  <component :is="currentView" />
</template>

<style scoped>

</style>