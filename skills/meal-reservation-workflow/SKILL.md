---
name: meal-reservation-workflow
description: 餐食預約示範專案的分層與修改指引（Vue 前端 + Node API）
---

# 何時使用

在 **OneWork** 倉庫裡要加新報餐類型、改假資料形狀、或調整前後端串接時，先照這份流程找對層級再改。

# 分層順序

1. **資料真相**：自助餐／便當／套餐內容以 **後端** `backend/src/data/*.js` 為準，前端經 `mealApi` → `mealService` → composable 取得；`src/mock/*.mockData.ts` 僅剩占位頁等靜態示意，**勿**當成自助餐主流程資料源。
2. **config**：若有表格或固定選項，補 `src/configs/*.config.ts`。
3. **types**：共用的 interface 放 `src/types`（自助餐回應見 `buffetApi.ts`）。
4. **api / service**：路徑與方法名與後端路由對齊。
5. **composable**：處理送出、Modal、競態與草稿狀態。
6. **view**：只負責版面與綁定。

**套餐（考題頁3）**：目錄與同鍵已存訂單走 `GET /api/combo/catalog` → `combo.api.ts` → `combo.service.ts` → `useComboReservation`；送單 `mealService.submitComboOrder` → `POST /api/combo`；成功明細以 **`ComboOrderSuccessModal`** 顯示（後端回傳，非獨立路由）。

# 後端對應

- Express 路由掛在 `/api` 底下；本機開發靠 Vite proxy，Docker 靠 nginx 反代。
- 新增 POST 時記得在 `backend/src/routes/meals.js` 加一筆，並同步 `mealApi` / `mealService`。

# 注意

- 套餐成功 UI 為彈窗，資料來自 **POST 回傳**；`combo.mockData.ts` 可作離線參考，與後端 `comboGridItems` 宜保持形狀一致。
