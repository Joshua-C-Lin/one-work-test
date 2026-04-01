import { mealApi } from '@/api/mealApi'
import type { ComboOrderSuccessResponse } from '@/types/comboApi'

/**
 * Service 層：畫面不直接碰 axios，改走這裡。
 * 之後若後端換成 GraphQL 或 WebSocket，只改 service 即可。
 */
export const mealService = {
  async fetchBuffetMeta() {
    const { data } = await mealApi.getBuffetMeta()
    return data
  },
  async fetchBuffetSchedule(week: string, location: string) {
    const { data } = await mealApi.getBuffetSchedule(week, location)
    return data
  },
  async submitBuffetOrder(payload: Record<string, unknown>) {
    const { data } = await mealApi.postBuffet(payload)
    return data
  },
  async fetchBentoCatalog(week?: string, location?: string) {
    const { data } = await mealApi.getBentoCatalog(
      week != null && location != null ? { week, location } : undefined,
    )
    return data
  },
  async submitBentoOrder(payload: Record<string, unknown>) {
    const { data } = await mealApi.postBento(payload)
    return data
  },
  /** 套餐「目錄」：`combo.service` → `combo.api` → `GET /api/combo/catalog`；送單：`POST /api/combo` */
  async submitComboOrder(
    payload: Record<string, unknown>,
  ): Promise<ComboOrderSuccessResponse> {
    const { data } = await mealApi.postCombo(payload)
    return data
  },
}
