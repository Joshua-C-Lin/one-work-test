import type { InjectionKey } from 'vue'

/** 自助餐份數與 composable 共用同一 reactive，避免多層 prop 綁定寫回異常 */
export const buffetQuantitiesKey: InjectionKey<Record<string, number>> = Symbol(
  'buffetQuantities',
)
