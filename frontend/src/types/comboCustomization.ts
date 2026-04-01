/** 單一品項客製化選項（對應設計稿 Modal） */
export interface ComboCustomization {
  /** 客製選項（複選）：不醬、不菜、不蛋 */
  customs: string[]
  /** 中杯飲料 */
  drink: string
  sweetness: string
  ice: string
}

export const COMBO_CUSTOM_OPTIONS = ['不醬', '不菜', '不蛋'] as const

export const COMBO_DRINK_OPTIONS = ['紅茶', '奶茶', '豆漿'] as const

export const COMBO_SWEETNESS_OPTIONS = [
  '全糖',
  '少糖',
  '半糖',
  '微糖',
  '無糖',
] as const

export const COMBO_ICE_OPTIONS = [
  '正常冰',
  '少冰',
  '半冰',
  '微冰',
  '去冰',
] as const

export const DEFAULT_COMBO_CUSTOMIZATION: ComboCustomization = {
  customs: ['不醬'],
  drink: '奶茶',
  sweetness: '微糖',
  ice: '少冰',
}

export function cloneComboCustomization(
  c: ComboCustomization,
): ComboCustomization {
  return {
    customs: [...c.customs],
    drink: c.drink,
    sweetness: c.sweetness,
    ice: c.ice,
  }
}

/** 卡片與訂單摘要用一行文字 */
export function formatComboCustomizationSummary(c: ComboCustomization): string {
  const parts: string[] = []
  if (c.customs.length) parts.push(c.customs.join('、'))
  if (c.drink) parts.push(c.drink)
  if (c.sweetness) parts.push(c.sweetness)
  if (c.ice) parts.push(c.ice)
  return parts.join(' · ')
}
