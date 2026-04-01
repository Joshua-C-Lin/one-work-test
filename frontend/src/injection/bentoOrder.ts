import type { InjectionKey } from 'vue'

/** 便當份數與父層 composable 共用同一 reactive，避免 v-model 綁在 prop 巢狀屬性導致無法寫回 */
export const bentoQuantitiesKey: InjectionKey<Record<string, number>> = Symbol(
  'bentoQuantities',
)
