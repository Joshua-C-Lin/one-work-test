# 程式風格約定（本專案）

## TypeScript / Vue

- 新檔案優先使用 **`<script setup lang="ts">`**，型別放在 `src/types` 或元件旁邊的 interface。
- **Props** 用 `defineProps` 明確型別；能推導的就不重複註解。
- 註解用 **繁體中文**，說明「為什麼這樣切」或「之後要換成什麼」，避免重複程式字面意思。

## 目錄習慣

- **config**：只放欄位定義、常數對照表，不放 API 呼叫。
- **mock**：檔名固定 `*.mockData.ts`，內容可被畫面與 popup 同時引用。
- **composable**：檔名 `useXxx.ts`，回傳 ref/reactive 與方法；不直接綁定特定路由名稱（除非該 composable 明確只服務某一條流程）。

## API 與錯誤

- 前端錯誤先以 **ant-design-vue** 的 `Modal` / `message` 呈現；後端日後可統一錯誤碼再在 `httpClient` 攔截。
- 後端路由一檔一資源，Express **只做 HTTP**，不把資料存取寫死在 `index.js`。

## 樣式

- 版面以 **Ant Design** 的 `Layout`、`Form`、`Table` 為主；僅在必要處加 scoped less/css。
- 全域 `style.css` 只保留 reset，避免覆蓋元件庫。

## Git / 協作（建議）

- 功能分支開發，commit 訊息說明行為變更而非只寫檔名。
