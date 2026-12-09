# OatNote

React + TypeScript + Tailwind CSS 前端，FastAPI 後端。不使用資料庫、不使用 Docker。

```
OatNote/
├── frontend/   # Vite + React 19 + TypeScript + Tailwind CSS v4
└── backend/    # FastAPI + Uvicorn（Python 3.12）
```

## 本機開發

開兩個終端機：

```powershell
# 1) 後端 → http://localhost:8000  （API 文件：http://localhost:8000/docs）
cd backend
python -m venv .venv            # 只需第一次
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\python -m uvicorn app.main:app --reload --port 8000

# 2) 前端 → http://localhost:5173
cd frontend
npm install                     # 只需第一次
npm run dev
```

開發時前端呼叫 `/api/...`，Vite 會自動轉發到 `localhost:8000`（見 `frontend/vite.config.ts`）。

## 環境變數

| 位置 | 變數 | 說明 |
|---|---|---|
| backend | `ALLOWED_ORIGINS` | 允許的前端網址，逗號分隔。預設 `http://localhost:5173` |
| frontend | `VITE_API_URL` | 後端網址（**build 時**寫入）。留空則用同網域 `/api` |

## 部署到 Railway（兩個服務，同一個 repo）

1. 把整個專案推到 GitHub。
2. Railway 建立 Project → **Deploy from GitHub repo**，建立兩個 service：

   **backend**
   - Settings → Root Directory：`/backend`
   - Settings → Config-as-code 路徑：`/backend/railway.json`（設定啟動指令與健康檢查）
   - Variables：`ALLOWED_ORIGINS=https://你的網域.com`
   - Custom Domain：`api.你的網域.com`

   **frontend**
   - Settings → Root Directory：`/frontend`（Railway 會自動偵測 Vite，build 後用靜態伺服器提供）
   - Variables：`VITE_API_URL=https://api.你的網域.com`
   - Custom Domain：`你的網域.com`

3. 依 Railway 顯示的 CNAME 記錄到你的 DNS 服務商設定。

## 改內容

- **網站文案**：全部在 [`frontend/src/content.ts`](frontend/src/content.ts)，改文字只要動這個檔案。
- **配對規則**（配料、過敏原、風味相容分數）：在 [`backend/app/routers/pairing.py`](backend/app/routers/pairing.py)。目前是網站示意資料，請依實際產品調整。
- **頁面區塊**：每個區塊是 `frontend/src/components/` 底下的一個元件，順序在 `App.tsx`。

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/health` | 健康檢查 |
| GET | `/api/catalog` | 基底、配料、可排除的過敏原 |
| POST | `/api/pairing` | 依基底、4–6 種配料與忌口，配出 4–5 種組合（共 20 包） |

後端不儲存任何資料，不需要資料庫。
