import type { BentoItem } from '@/types/meal'

/** 便當供應商與菜單假資料 */
export const bentoMockData = {
  supplierName: '鄰近商圈特約便當',
  /** 今日可訂品項 */
  menu: [
    { key: 'pork', label: '排骨飯', price: 85 },
    { key: 'chicken', label: '雞腿飯', price: 90 },
    { key: 'veg', label: '素食便當', price: 75 },
  ] satisfies BentoItem[],
  /** 取餐時段 */
  pickupWindows: ['11:40', '12:10', '12:40'],
}
