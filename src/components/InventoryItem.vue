<script setup lang="ts">
import type { Item } from '@/types/Item';

defineProps<{
  item: Item;
}>();

defineEmits<{
  (e: 'increase'): void;
  (e: 'decrease'): void;
  (e: 'remove'): void;
}>();
</script>

<template>
  <div
    class="bg-gray-800 rounded-lg p-4 flex flex-col md:flex-row items-center md:justify-between gap-4 shadow-md border border-gray-700 transition-all hover:bg-gray-750"
  >
    <div class="flex items-center gap-4 w-full md:w-1/3">
      <div
        class="w-16 h-16 bg-gray-700 rounded-md flex items-center justify-center overflow-hidden shrink-0 border border-gray-600"
      >
        <img
          v-if="item.icon"
          :src="item.icon"
          :alt="item.name"
          class="w-full h-full object-cover"
        />
        <span
          v-else
          class="text-2xl"
          >???</span
        >
      </div>
      <div class="flex flex-col">
        <span class="font-bold text-lg text-white">{{ item.name }}</span>
        <span class="text-sm text-gray-400 md:hidden"
          >Вес: {{ item.weight }} кг</span
        >
      </div>
    </div>

    <div
      class="flex items-center gap-3 bg-gray-900 rounded-lg p-1 border border-gray-700"
    >
      <button
        @click="$emit('decrease')"
        class="w-8 h-8 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded text-white transition active:scale-95 cursor-pointer"
      >
        -
      </button>
      <span class="w-8 text-center text-white font-bold">{{
        item.quantity
      }}</span>
      <button
        @click="$emit('increase')"
        class="w-8 h-8 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded text-white transition active:scale-95 cursor-pointer"
      >
        +
      </button>
    </div>

    <div class="hidden md:block w-24 text-center text-gray-300">
      {{ (item.weight * item.quantity).toFixed(1) }} кг
    </div>

    <button
      @click="$emit('remove')"
      class="text-red-400 hover:text-red-300 transition p-2 rounded hover:bg-red-400/10 cursor-pointer"
      title="Remove Item"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </button>
  </div>
</template>
