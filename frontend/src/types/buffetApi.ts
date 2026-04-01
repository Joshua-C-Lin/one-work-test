import type { BuffetDayBlock } from '@/types/meal'
import type { MealSelectOption, MealWeekOption } from '@/types/mealShared'

/** GET /api/buffet/meta */
export interface BuffetMetaResponse {
  locationOptions: MealSelectOption[]
  weekOptions: MealWeekOption[]
  deadlineLines: string[]
  defaultLocation: string
  defaultWeek: string
}

/** GET /api/buffet/schedule */
export interface BuffetScheduleResponse {
  week: string
  location: string
  weekDays: BuffetDayBlock[]
  /** 已送出過的訂單份數；無訂單時為 {}，畫面預設為 0 */
  savedQuantities: Record<string, number>
  orderId: string | null
  updatedAt: string | null
}
