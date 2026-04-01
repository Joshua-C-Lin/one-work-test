/** 自助餐週曆：單日狀態（尚未公佈／可訂／整區暫停） */
export type BuffetDayStatus = 'menu-pending' | 'open' | 'suspended'

/** 餐別色塊：對應設計稿午餐黃／下午茶綠／晚餐藍 */
export type BuffetMealTone = 'lunch' | 'afternoon' | 'dinner'

/** 可報餐的一格：內含菜名列表與份數（由畫面綁定） */
export interface BuffetMealSlot {
  id: string
  tone: BuffetMealTone
  label: string
  menuItems: string[]
  /** 取餐時段說明（顯示在卡片底部） */
  timeRange: string
  /** 後端若關閉單一餐別可設 false；畫面改為不顯示 stepper */
  orderable: boolean
  /** 已過取餐時段則 false，份數僅能檢視不可改（與 orderable 同時為 true 時才有意義） */
  editable?: boolean
  /** 單格暫停（例如當日午餐另因活動停餐） */
  suspendNote?: string
}

/** 週曆其中一天 */
export interface BuffetDayBlock {
  id: string
  date: string
  weekday: string
  status: BuffetDayStatus
  /** status 為 suspended 時顯示原因 */
  suspendReason?: string
  /** 可點餐時才有內容 */
  meals?: BuffetMealSlot[]
}

/** 成功 popup 單筆取餐資訊（dummy 結構與設計稿一致） */
export interface BuffetSuccessOrderCard {
  pickupNo: string
  /** 取餐抬頭；可留空改由畫面依地點組字 */
  typeLine?: string
  dishLine: string
  qty: number
  timeLine: string
}

/** 便當假資料：店舖與品項的靜態結構 */
export interface BentoItem {
  key: string
  label: string
  price: number
}

/** 套餐報餐：格線內單一品項（以份數加減，預付＝Σ 單價×份數） */
export interface ComboGridItem {
  id: string
  name: string
  price: number
  /** 無客製 Modal 時顯示的靜態說明 */
  note?: string
  imageUrl?: string
  /** 為 true 時可點開客製化（checkbox／飲料／甜度／冰量） */
  customizable?: boolean
}

