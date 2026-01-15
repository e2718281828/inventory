import { ref, computed } from 'vue';
import type { Item } from '@/types/Item';

const STORAGE_KEY = 'inventory_items';
const SAVE_DEBOUNCE_MS = 300;

const itemsMap = ref<Map<string, Item>>(new Map());
const itemIds = ref<string[]>([]);

const totalQuantity = ref(0);
const totalWeight = ref(0);

const isLoading = ref(false);

let saveTimer: number | null = null;

const serialize = (): Item[] => {
  const arr: Item[] = [];
  for (const id of itemIds.value) {
    const item = itemsMap.value.get(id);
    if (item) arr.push(item);
  }
  return arr;
};

const scheduleSave = () => {
  if (saveTimer) clearTimeout(saveTimer);

  saveTimer = window.setTimeout(() => {
    const data = serialize();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    saveTimer = null;
  }, SAVE_DEBOUNCE_MS);
};

const loadItems = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return;

  try {
    const parsed: Item[] = JSON.parse(stored);

    const map = new Map<string, Item>();
    const ids: string[] = [];

    let qty = 0;
    let weight = 0;

    for (const item of parsed) {
      map.set(item.id, item);
      ids.push(item.id);
      qty += item.quantity;
      weight += item.quantity * item.weight;
    }

    itemsMap.value = map;
    itemIds.value = ids;
    totalQuantity.value = qty;
    totalWeight.value = weight;
  } catch (e) {
    console.error('Failed to parse inventory items', e);
  }
};

// API
export function useInventory() {
  const addItem = (newItem: Omit<Item, 'quantity'> & { quantity?: number }) => {
    const qty = newItem.quantity ?? 1;
    if (qty <= 0) return;

    const existing = itemsMap.value.get(newItem.id);

    if (existing) {
      existing.quantity += qty;
      totalQuantity.value += qty;
      totalWeight.value += qty * existing.weight;
    } else {
      const item: Item = {
        ...newItem,
        quantity: qty,
      };

      itemsMap.value.set(item.id, item);
      itemIds.value.push(item.id);

      totalQuantity.value += qty;
      totalWeight.value += qty * item.weight;
    }

    scheduleSave();
  };

  const removeItem = (id: string) => {
    const item = itemsMap.value.get(id);
    if (!item) return;

    totalQuantity.value -= item.quantity;
    totalWeight.value -= item.quantity * item.weight;

    itemsMap.value.delete(id);

    const index = itemIds.value.indexOf(id);
    if (index !== -1) itemIds.value.splice(index, 1);

    scheduleSave();
  };

  const updateQuantity = (id: string, delta: number) => {
    if (!Number.isInteger(delta)) return;

    const item = itemsMap.value.get(id);
    if (!item) return;

    const newQty = item.quantity + delta;

    totalQuantity.value += delta;
    totalWeight.value += delta * item.weight;

    if (newQty <= 0) {
      removeItem(id);
    } else {
      item.quantity = newQty;
      scheduleSave();
    }
  };

  const removeAllItems = () => {
    itemsMap.value.clear();
    itemIds.value = [];
    totalQuantity.value = 0;
    totalWeight.value = 0;

    scheduleSave();
  };

  // Для нагрузочного теста: каждый вызов добавляет новые 10 000 элементов
  const add10000Items = async () => {
    if (isLoading.value) return;

    isLoading.value = true;

    const START_ID = 10;
    const BATCH_SIZE = 10000;
    const CHUNK_SIZE = 500;

    let maxId = START_ID - 1;

    for (const id of itemIds.value) {
      const num = Number(id);
      if (!Number.isNaN(num) && num > maxId) {
        maxId = num;
      }
    }

    const from = Math.max(maxId + 1, START_ID);
    const to = from + BATCH_SIZE - 1;

    let i = from;

    const processChunk = async () => {
      const end = Math.min(i + CHUNK_SIZE - 1, to);

      for (; i <= end; i++) {
        addItem({
          id: i.toString(),
          name: 'Item ' + i,
          icon: 'https://api.iconify.design/game-icons:3d-glasses.svg?color=%23ffffff',
          weight: 0.5,
          quantity: 1,
        });
      }

      await new Promise((resolve) => requestAnimationFrame(resolve));

      if (i <= to) {
        await processChunk();
      }
    };

    await processChunk();

    isLoading.value = false;
  };

  const items = computed(() => {
    return itemIds.value.map((id) => itemsMap.value.get(id)!);
  });

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    removeAllItems,
    totalQuantity: computed(() => totalQuantity.value),
    totalWeight: computed(() => totalWeight.value),
    add10000Items,
    loadItems,
    isLoading,
  };
}
