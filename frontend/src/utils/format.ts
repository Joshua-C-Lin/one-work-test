/** 把 ISO 字串轉成本地可讀時間，報餐成功訊息會用到 */
export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString('zh-TW', { hour12: false })
}
