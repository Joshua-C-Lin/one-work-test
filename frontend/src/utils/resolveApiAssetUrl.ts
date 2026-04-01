/**
 * 將後端菜單內的相對路徑（如 /static/bento/x.svg）轉成可載入的 URL。
 *
 * - 設 `VITE_API_BASE`：併到該網址（前後端不同網域時）。
 * - 未設且為開發模式：預設直連本機後端 `http://127.0.0.1:3001`，避免僅 `/api` 走 proxy
 *   而 `/static` 未轉發導致部分圖片 404。
 * - 正式打包且未設：沿用同源相對路徑（由 nginx 反代 `/static`）。
 */
export function resolveApiAssetUrl(path: string | undefined): string {
  if (!path) return ''
  if (path.startsWith('http://') || path.startsWith('https://')) return path

  const configured = import.meta.env.VITE_API_BASE ?? ''
  const devFallback = import.meta.env.VITE_DEV_API_ORIGIN ?? 'http://127.0.0.1:3001'
  const base =
    configured || (import.meta.env.DEV ? devFallback : '')

  if (base) {
    const b = base.replace(/\/$/, '')
    return path.startsWith('/') ? `${b}${path}` : `${b}/${path}`
  }
  return path.startsWith('/') ? path : `/${path}`
}
