<template>
  <div
    class="flex flex-col justify-between rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-lg"
    :class="{
      'bg-gray-800': item.top,
      'bg-gray-900': !item.top
    }">
    <div>
      <div class="header mb-3">
        <h3 class="text-xl font-bold text-white">
          {{ item.name }}
        </h3>
      </div>

      <p class="desc text-gray-400 mb-4 text-sm">
        {{ item.desc }}
      </p>
    </div>
    <div>
      <div class="meta mb-4">
        <div class="badges flex space-x-2">
          <Badge v-if="item.os" type="os" label="开源" />
          <Badge v-else type="close" label="闭源" />
          <Badge v-if="item.alive" type="alive" label="持续更新" />
          <Badge v-else type="dead" label="断更" />
        </div>
      </div>
      <div class="links flex space-x-3">
        <a
          v-if="item.url"
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800">
          访问网站
        </a>
        <a
          v-if="item.repo"
          :href="item.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-md hover:bg-gray-900 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-offset-gray-800">
          代码仓库
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavItem } from '../types';
import Badge from './Badge.vue'; // 假设创建了Badge组件

defineProps<{
  item: NavItem;
}>();
</script>
