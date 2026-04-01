import { httpClient } from '@/api/httpClient'
import type { ComboCatalogResponse } from '@/types/comboApi'

/**
 * 套餐目錄與已存訂單：GET /api/combo/catalog（後端記憶體；重啟清空）。
 */
export async function fetchComboCatalog(params: {
  location: string
  mealDate: string
  mealSlot: string
  pickupTime: string
}): Promise<ComboCatalogResponse> {
  const { data } = await httpClient.get<ComboCatalogResponse>('/api/combo/catalog', {
    params,
  })
  return data
}
