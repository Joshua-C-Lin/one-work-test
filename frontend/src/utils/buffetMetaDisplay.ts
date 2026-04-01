import type { BuffetMetaResponse } from '@/types/buffetApi'

/** 依 GET /api/buffet/meta 的 locationOptions 解析地點顯示名稱 */
export function buffetLocationLabelFromMeta(
  meta: BuffetMetaResponse | null | undefined,
  locationValue: string,
): string {
  const hit = meta?.locationOptions?.find((o) => o.value === locationValue)
  return hit?.label ?? locationValue
}

/** 成功彈窗取餐抬頭：自助餐 | 地點名稱 */
export function buffetTypeLineFromMeta(
  meta: BuffetMetaResponse | null | undefined,
  locationValue: string,
): string {
  return `自助餐 | ${buffetLocationLabelFromMeta(meta, locationValue)}`
}
