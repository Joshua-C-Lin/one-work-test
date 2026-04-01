import { fetchComboCatalog } from '@/api/combo.api'
import type { ComboCatalogResponse } from '@/types/comboApi'

/**
 * 套餐目錄 + 同篩選已存訂單：GET /api/combo/catalog。
 */
export async function loadComboCatalog(params: {
  location: string
  mealDate: string
  mealSlot: string
  pickupTime: string
}): Promise<ComboCatalogResponse> {
  return fetchComboCatalog(params)
}
