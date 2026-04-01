# 餐食預約 — 前端

## 環境（對照考題）

- Node：`nvm use`（見本目錄 `.nvmrc`，建議 **20.19.3**）
- Yarn：**≥ 1.21.1**
- 依賴：**ant-design-vue 4.2.6**（見 `package.json`）

## 指令

```bash
yarn install
yarn dev
yarn build
yarn preview   # 預覽 production build（可選）
```

開發伺服器預設 **`http://localhost:5173`**（見 `vite.config.ts`）。

**與後端**：報餐頁需呼叫 API。開發時請先於 **`backend`** 目錄啟動 API（預設 **3001**），前端會透過 Vite **proxy** 將 `/api`、`/static` 轉到該位址；無需另設 `VITE_API_BASE`。

## 考題三頁對應路由

| 頁面 | 路由 |
|------|------|
| 自助餐報餐 | `/buffet` |
| 便當報餐 | `/bento` |
| 套餐報餐 | `/combo`（報餐成功為彈窗，非獨立路由） |

分層與 mock 命名說明見倉庫根目錄 **`architecture.md`**。
