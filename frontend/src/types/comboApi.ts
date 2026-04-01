import type { ComboCustomization } from '@/types/comboCustomization'
import type { ComboGridItem } from '@/types/meal'

/** GET /api/combo/catalog：格線品項 + 同篩選鍵已存訂單（搜尋回填） */
export interface ComboCatalogResponse {
  items: ComboGridItem[]
  orderId: string | null
  savedQuantities: Record<string, number>
  savedContactPhone: string
  savedCustomizations: Record<string, ComboCustomization>
  updatedAt: string | null
}

/** POST /api/combo 成功回傳（供報餐成功彈窗與後端對齊） */
export interface ComboOrderSuccessLine {
  name: string
  /** 客製等第二行小字 */
  detail?: string
  lineTotal: number
}

export interface ComboOrderSuccessResponse {
  success: boolean
  orderId: string
  pickupNo: string
  /** 如「套餐 | 大成台南總部」 */
  headerLine: string
  /** 如「2026/04/01 (二) 08:15」 */
  displayDateTime: string
  contactPhone: string
  /** 如「* 薪水給付」 */
  paymentMethod: string
  /** 後端依品項重算 */
  totalPrice: number
  lines: ComboOrderSuccessLine[]
  received?: Record<string, unknown>
}
