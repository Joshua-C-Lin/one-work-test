/** GET /api/bento/catalog — 便當週曆與品項目錄 */

export type BentoCatalogDayStatus = 'menu-pending' | 'open' | 'suspended'

export type BentoCatalogMealTone = 'lunch' | 'dinner'

export interface BentoCatalogMenuItem {
  key: string
  label: string
  price: number
  /** 後端靜態路徑，如 /static/bento/chicken.svg */
  imageUrl?: string
}

export interface BentoCatalogMealSlot {
  id: string
  tone: BentoCatalogMealTone
  label: string
  /** 可訂餐時列出可選品項 key（對應 menu） */
  itemKeys: string[]
  orderable: boolean
  /** 取餐／供餐時段說明 */
  timeRange?: string
  suspendNote?: string
}

export interface BentoCatalogDay {
  id: string
  date: string
  weekday: string
  status: BentoCatalogDayStatus
  suspendReason?: string
  meals?: BentoCatalogMealSlot[]
}

export interface BentoCatalogResponse {
  supplierName: string
  /** 後端本次套用的篩選（與 GET query 一致） */
  appliedWeek?: string
  appliedLocation?: string
  /** 人類可讀篩選摘要，例如「2026/4月/第2週 · 大成台南總部」 */
  filterSummary?: string
  /** 便當專用截止說明；若無則前端可退回 buffet meta */
  deadlineLines?: string[]
  menu: BentoCatalogMenuItem[]
  pickupWindows: string[]
  /** 依日／午餐晚餐；與自助餐週曆語意對齊 */
  weekDays: BentoCatalogDay[]
  /** 以下與 GET /api/buffet/schedule 之 orderId／savedQuantities 語意對齊 */
  orderId?: string | null
  savedQuantities?: Record<string, number>
  savedContactPhone?: string
  savedRemark?: string
  updatedAt?: string | null
}

/** 份數 key：`${slotId}::${itemKey}` */
export function bentoQuantityKey(slotId: string, itemKey: string) {
  return `${slotId}::${itemKey}`
}
