<script setup lang="ts">
import { useInventory } from '@/composables/useInventory';
import { availableItems } from '@/data/items';
import type { Item } from '@/types/Item';

const { removeAllItems, add10000Items, isLoading } = useInventory();

defineEmits<{
  (e: 'add', item: Omit<Item, 'quantity'>): void;
}>();
</script>

<template>
  <div class="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-lg mb-8">
    <h2 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
      Доступные предметы
    </h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <button
        v-for="item in availableItems"
        :key="item.id"
        @click="$emit('add', item)"
        class="group flex flex-col items-center p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-all active:scale-95 border border-gray-600 hover:border-blue-500 cursor-pointer"
      >
        <div
          class="w-12 h-12 mb-2 bg-gray-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
        >
          <img
            :src="item.icon"
            :alt="item.name"
            class="w-8 h-8"
          />
        </div>
        <span
          class="font-semibold text-sm text-gray-200 group-hover:text-white text-center"
          >{{ item.name }}</span
        >
        <span class="text-xs text-gray-400 mt-1">{{ item.weight }} кг</span>
      </button>
    </div>

    <!-- Для тестов -->
    <div class="flex justify-end mt-4">
      <button
        class="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
        :disabled="isLoading"
        @click="add10000Items"
      >
        <span>
          {{
            isLoading ? 'Загрузка...' : 'Добавить уникальные 10000 предметов'
          }}
        </span>
      </button>

      <button
        class="ml-4 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
        @click="removeAllItems"
      >
        Очистить инвентарь
      </button>
    </div>
  </div>
</template>
