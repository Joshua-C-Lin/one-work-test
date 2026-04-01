import { httpClient } from '@/api/httpClient'
import type { BentoCatalogResponse } from '@/types/bentoApi'
import type { ComboOrderSuccessResponse } from '@/types/comboApi'
import type { BuffetMetaResponse, BuffetScheduleResponse } from '@/types/buffetApi'
/** 後端回傳的通用包裝（與 Express 路由對齊） */
export interface ApiOrderResponse<T = Record<string, unknown>> {
  success: boolean
  orderId: string
  received: T
  /** 自助餐 upsert：true 為新訂單，false 為更新同一訂單 */
  created?: boolean
}

/** 只負責 HTTP 路徑與型別，不夾帶畫面邏輯 */
export const mealApi = {
  getBuffetMeta() {
    return httpClient.get<BuffetMetaResponse>('/api/buffet/meta')
  },
  getBuffetSchedule(week: string, location: string) {
    return httpClient.get<BuffetScheduleResponse>('/api/buffet/schedule', {
      params: { week, location },
    })
  },
  postBuffet(payload: Record<string, unknown>) {
    return httpClient.post<ApiOrderResponse>('/api/buffet', payload)
  },
  getBentoCatalog(params?: { week?: string; location?: string }) {
    return httpClient.get<BentoCatalogResponse>('/api/bento/catalog', { params })
  },
  postBento(payload: Record<string, unknown>) {
    return httpClient.post<ApiOrderResponse>('/api/bento', payload)
  },
  /** 套餐目錄：`combo.api` → `GET /api/combo/catalog`；此處僅送單 `POST /api/combo` */
  postCombo(payload: Record<string, unknown>) {
    return httpClient.post<ComboOrderSuccessResponse>('/api/combo', payload)
  },
}
