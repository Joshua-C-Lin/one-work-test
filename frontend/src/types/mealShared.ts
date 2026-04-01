/**
 * 跨頁共用的選項與設定型別（自助餐、報餐紀錄、每週菜單、後台篩選都會用到同一套 id）。
 */
export interface MealSelectOption<T extends string = string> {
  value: T
  label: string
  /** 給列表或匯出用的簡寫，可選 */
  shortCode?: string
}

/** 週次篩選：value 建議與後端週主鍵一致（例如 ISO 週） */
export interface MealWeekOption extends MealSelectOption {
  /** 西元年，方便每週菜單頁做標題 */
  year: number
  /** 1–12 */
  month: number
  /** 該月第幾週 */
  weekIndex: number
}
