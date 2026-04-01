import axios from 'axios'

/**
 * 單一 axios 實例：之後要加攔截器（帶 token、統一錯誤 toast）只改這裡。
 * baseURL 由 .env 控制，方便 Docker / nginx 部署時換環境變數。
 */
export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? '',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})
