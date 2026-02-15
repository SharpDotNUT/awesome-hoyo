<script setup lang="ts">
import { string } from 'astro:schema';

const props = defineProps<{
  label: string;
  type: 'os' | 'close' | 'alive' | 'dead' | 'top';
}>();

const colors = {
  os: 'bg-green-700',
  close: 'bg-red-700',
  alive: 'bg-green-700',
  dead: 'bg-red-700',
  top: 'bg-yellow-700'
};
</script>

<template>
  <div class="rounded-sm px-1 py-0.5 text-sm" :class="colors[type]">
    {{ label }}
  </div>
</template>
