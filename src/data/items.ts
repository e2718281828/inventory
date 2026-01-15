import type { Item } from '@/types/Item';

function getIcon(name: string) {
  return `https://api.iconify.design/game-icons:${name}.svg?color=%23ffffff`;
}

export const availableItems: Omit<Item, 'quantity'>[] = [
  {
    id: '1',
    name: 'Очки',
    icon: getIcon('3d-glasses'),
    weight: 0.1,
  },
  {
    id: '2',
    name: 'Молот',
    icon: getIcon('3d-hammer'),
    weight: 3.5,
  },
  {
    id: '3',
    name: 'Автомат',
    icon: getIcon('ak47'),
    weight: 3,
  },
  {
    id: '4',
    name: 'Игральная карта',
    icon: getIcon('ace'),
    weight: 0.01,
  },
  {
    id: '5',
    name: 'Топор',
    icon: getIcon('battle-axe'),
    weight: 4.5,
  },
  {
    id: '6',
    name: 'Щит',
    icon: getIcon('shield'),
    weight: 5.0,
  },
  {
    id: '7',
    name: 'Яблоко',
    icon: getIcon('apple-seeds'),
    weight: 0.2,
  },
  {
    id: '8',
    name:  'Банан',
    icon: getIcon('banana'),
    weight: 0.3,
  },
];
