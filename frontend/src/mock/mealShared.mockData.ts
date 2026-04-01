import type { MealSelectOption, MealWeekOption } from '@/types/mealShared'

/**
 * 全站共用的「用餐地點」選項：自助餐篩選、報餐紀錄查詢、取餐號顯示都會引用同一批 id，
 * 之後接 API 時只要維護 value ↔ 後端代碼對照。
 */
export const diningLocationOptions = [
  { value: 'tainan-hq', label: '大成台南總部', shortCode: 'TN-HQ' },
  { value: 'taichung', label: '台中分公司餐廳', shortCode: 'TC' },
  { value: 'taipei-lab', label: '台北研發中心', shortCode: 'TP-LAB' },
  { value: 'kaohsiung', label: '高雄物流園區', shortCode: 'KH' },
  { value: 'hsinchu', label: '新竹廠區餐廳', shortCode: 'HC' },
] as const satisfies readonly MealSelectOption[]

export type DiningLocationValue = (typeof diningLocationOptions)[number]['value']

/** 預設地點（與設計稿一致） */
export const defaultDiningLocation: DiningLocationValue = 'tainan-hq'

/**
 * 「用餐日期／週次」選項：3–5 月 demo；與後端 mealSharedData 對齊。
 */
export const mealWeekPeriodOptions: MealWeekOption[] = [
  {
    value: '2026-w1',
    label: '2026/3月/第1週',
    year: 2026,
    month: 3,
    weekIndex: 1,
  },
  {
    value: '2026-w2',
    label: '2026/3月/第2週',
    year: 2026,
    month: 3,
    weekIndex: 2,
  },
  {
    value: '2026-w3',
    label: '2026/4月/第1週',
    year: 2026,
    month: 4,
    weekIndex: 1,
  },
  {
    value: '2026-w4',
    label: '2026/4月/第2週',
    year: 2026,
    month: 4,
    weekIndex: 2,
  },
  {
    value: '2026-w5',
    label: '2026/5月/第1週',
    year: 2026,
    month: 5,
    weekIndex: 1,
  },
]

/** 與後端 defaultMealWeek 一致：4 月中下旬，方便 demo 可編輯 */
export const defaultMealWeek = '2026-w4'

/** 依 value 找地點顯示名稱（報餐紀錄、取餐號字串組裝會用到） */
export function getDiningLocationLabel(value: string): string {
  const hit = diningLocationOptions.find((o) => o.value === value)
  return hit?.label ?? value
}

/** 依 value 找週次顯示字串 */
export function getMealWeekLabel(value: string): string {
  const hit = mealWeekPeriodOptions.find((o) => o.value === value)
  return hit?.label ?? value
}

/**
 * 與餐期無關、全站一致的截止規則文案（自助餐區塊、每週菜單頁提示可共用）。
 */
export const globalMealDeadlineLines = [
  '早餐／午餐：前一日 17:00 截止',
  '下午茶／晚餐：當日 10:00 截止',
  '夜宵：當日 17:00 截止',
] as const
