import type { BuffetMealTone } from '@/types/meal'

/**
 * 餐別色塊對應的版面 class，設計稿：午餐偏黃、下午茶偏綠、晚餐偏藍。
 * 之後若換主題色，只改這張對照表。
 */
export const buffetToneClass: Record<BuffetMealTone, string> = {
  lunch: 'buffet-card--lunch',
  afternoon: 'buffet-card--afternoon',
  dinner: 'buffet-card--dinner',
}

/** 左側直條色（標題列） */
export const buffetToneBar: Record<BuffetMealTone, string> = {
  lunch: '#faad14',
  afternoon: '#52c41a',
  dinner: '#1890ff',
}
