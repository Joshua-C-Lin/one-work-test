import type { ComboGridItem } from '@/types/meal'

/**
 * 套餐假資料：設計稿為四欄格線、每格橫向卡片＋份數加減（與後端 `comboGridItems` 對齊）。
 */
export const comboMockData = {
  items: [
    {
      id: 'combo-1',
      name: '牛肉蔬菜蛋堡套餐',
      price: 70,
      customizable: true,
    },
    {
      id: 'combo-2',
      name: '咔啦雞腿蛋堡套餐',
      price: 70,
      customizable: true,
    },
    {
      id: 'combo-3',
      name: '鮪魚蛋餅套餐',
      price: 60,
      note: '綠茶 · 微糖 · 少冰',
    },
    {
      id: 'combo-4',
      name: '豬排蛋餅套餐',
      price: 60,
    },
    {
      id: 'combo-5',
      name: '薯餅蛋堡套餐',
      price: 60,
    },
    {
      id: 'combo-6',
      name: '火腿蛋餅套餐',
      price: 60,
    },
    {
      id: 'combo-7',
      name: '起司蛋餅套餐',
      price: 60,
    },
    {
      id: 'combo-8',
      name: '蔬食蛋餅套餐',
      price: 60,
    },
  ] satisfies ComboGridItem[],
}
