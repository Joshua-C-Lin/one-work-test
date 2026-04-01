/**
 * 把巢狀結構攤平成「路徑字串 → 值」方便塞進 Descriptions 或除錯列印，
 * 純工具函式，不依賴畫面框架。
 */
export function flattenLeaves(
  input: unknown,
  prefix = '',
): Record<string, string | number | boolean | null> {
  const out: Record<string, string | number | boolean | null> = {}

  const walk = (val: unknown, path: string) => {
    if (val === null || val === undefined) {
      out[path || 'root'] = val as null
      return
    }
    if (Array.isArray(val)) {
      val.forEach((item, idx) => {
        const p = `${path}[${idx}]`
        if (item !== null && typeof item === 'object') {
          walk(item, p)
        } else {
          out[p] = item as string | number | boolean | null
        }
      })
      return
    }
    if (typeof val === 'object') {
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
        const p = path ? `${path}.${k}` : k
        if (Array.isArray(v)) {
          walk(v, p)
        } else if (v !== null && typeof v === 'object') {
          walk(v, p)
        } else {
          out[p] = v as string | number | boolean | null
        }
      }
      return
    }
    out[path || 'value'] = val as string | number | boolean
  }

  walk(input, prefix)
  return out
}
