<script setup lang="ts">
import { useInventory } from '@/composables/useInventory';
import InventoryItem from '@/components/InventoryItem.vue';
import { ref, onMounted, onUnmounted, computed } from 'vue';
// @ts-ignore
import { RecycleScroller } from 'vue3-virtual-scroller';

const { items, updateQuantity, removeItem, totalQuantity, totalWeight } =
  useInventory();

const itemSize = ref(112);

function updateItemSize() {
  itemSize.value = window.innerWidth >= 768 ? 110 : 220;
}

onMounted(() => {
  updateItemSize();
  window.addEventListener('resize', updateItemSize);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateItemSize);
});

// Отключение виртуализации при малом количестве предметов
const useVirtualization = computed(() => items.value.length >= 10);
</script>

<template>
  <div class="w-full max-w-4xl mx-auto p-4">
    <div
      class="hidden md:flex items-center justify-between px-4 py-2 text-gray-400 text-xs uppercase tracking-wider mb-2 font-semibold"
    >
      <div class="w-1/3">Предмет</div>
      <div class="w-32 text-center">Количество</div>
      <div class="w-24 text-center">Общий вес</div>
      <div class="w-10"></div>
    </div>

    <!-- Виртуализированный список -->
    <RecycleScroller
      v-if="useVirtualization"
      :items="items"
      :item-size="itemSize"
      key-field="id"
      class="space-y-3"
      page-mode
      :key="itemSize"
    >
      <template #default="{ item }">
        <InventoryItem
          :item="item"
          @increase="updateQuantity(item.id, 1)"
          @decrease="updateQuantity(item.id, -1)"
          @remove="removeItem(item.id)"
        />
      </template>
    </RecycleScroller>

    <!-- Обычный список -->
    <div
      v-else
      class="space-y-3"
    >
      <InventoryItem
        v-for="item in items"
        :key="item.id"
        :item="item"
        @increase="updateQuantity(item.id, 1)"
        @decrease="updateQuantity(item.id, -1)"
        @remove="removeItem(item.id)"
      />
    </div>

    <div
      v-if="items.length === 0"
      class="text-center py-8 text-gray-500 bg-gray-800/50 rounded-lg border border-gray-700 border-dashed"
    >
      <p class="text-lg">Инвентарь пуст</p>
    </div>

    <div
      class="mt-8 bg-gray-800 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between border border-gray-700 shadow-lg"
    >
      <div class="text-gray-400">
        Общее количество предметов:
        <span class="text-white font-bold text-xl ml-2">{{
          totalQuantity
        }}</span>
      </div>
      <div class="text-gray-400 mt-4 md:mt-0">
        Общий вес:
        <span class="text-white font-bold text-xl ml-2"
          >{{ totalWeight.toFixed(1) }} кг</span
        >
      </div>
    </div>
  </div>
</template>
