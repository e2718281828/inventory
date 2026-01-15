<script setup lang="ts">
import { onMounted } from 'vue';
import InventoryList from '@/components/InventoryList.vue';
import AvailableItems from '@/components/AvailableItems.vue';
import { useInventory } from '@/composables/useInventory';
import type { Item } from '@/types/Item';

const { addItem, loadItems } = useInventory();

onMounted(() => {
  loadItems();
});

const handleAddItem = (item: Omit<Item, 'quantity'>) => {
  addItem({ ...item, quantity: 1 });
};
</script>

<template>
  <div
    class="min-h-screen bg-gray-900 text-white selection:bg-blue-500 selection:text-white"
  >
    <div class="container mx-auto py-12 px-4">
      <h1 class="text-5xl font-extrabold text-center mb-12 text-blue-400">
        Inventory
      </h1>

      <AvailableItems @add="handleAddItem" />

      <InventoryList />
    </div>
  </div>
</template>
