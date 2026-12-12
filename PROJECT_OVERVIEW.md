# OatNote 專案總覽（給下一次對話快速接手用）

> 最後更新：2026-12-12（最新 commit `596d0cb`）。每完成一段工作，請更新「進度紀錄」與「待辦」。

## 這是什麼

「脆脆念 OatNote」個人化機能燕麥脆片訂閱品牌的**單頁品牌網站**，含一個互動的「智慧配對」demo。
繁體中文、手機優先。無資料庫、無 Docker、無登入、後端不存任何資料。

- 前端：Vite 8 + React 19 + TypeScript 7 + Tailwind CSS v4（`@theme` 寫在 `index.css`），lint 用 oxlint
- 後端：FastAPI + Uvicorn，Python 3.12
- 線上：前端 https://oatnote.up.railway.app ／ 後端 https://backend-production-7c7f164f.up.railway.app
- GitHub：daniellife624/OatNote（public），push 到 `main` 即自動部署 Railway

本機啟動、環境變數、Railway 設定步驟都在 [README.md](README.md)，這裡不重複。

## 檔案地圖

```
frontend/
  index.html              # <title>、description、OG meta（2026-12-09 已設好）
  public/favicon.svg
  src/
    App.tsx               # 區塊順序 = 頁面由上到下
    content.ts            # ★ 全站文案與產品資料（品牌、基底、風味、方案、流程…）
    api.ts                # fetch 包裝 + 型別（Catalog / PairingResult）
    theme.ts              # 三色袋 Tailwind class 與色碼、配對組合色
    index.css             # Tailwind @theme：oat/ink 色、三色袋色、動畫 keyframes
    hooks/useInView.ts    # 捲動進場偵測
    components/
      ui.tsx              # 共用：Section（eyebrow+title）、Reveal（淡入）、Chip
      Header.tsx / BackToTop.tsx
      Hero.tsx            #top      標語 + specs 數字卡
      WhyOatNote.tsx      #why      三個痛點 + 兩個 Persona
      Match.tsx           #match    小測驗 → 推薦基底（純前端）
      Bases.tsx           #bases    三大機能基底
      Flavors.tsx         #flavors  台灣在地風味庫（1 基底 × 2 配料）
      PairingDemo.tsx     #note/#try 30 秒飲食筆記 → 呼叫 POST /api/pairing（唯一接後端的區塊）
      Feedback.tsx        #feedback 開箱 3 秒回饋（純前端示意）
      BoxSection.tsx      #box      訂閱到開箱流程 + 包裝；內含 BoxPreview.tsx（20 包盒子預覽）
      Plans.tsx           #plans    方案與 perks
      About.tsx           #about    品牌故事、價值；同檔 export Footer
backend/
  railway.json            # 啟動指令 + 健康檢查 /api/health
  app/main.py             # FastAPI、CORS（ALLOWED_ORIGINS）
  app/config.py
  app/routers/pairing.py  # ★ 配對邏輯與資料：BASES、TOPPINGS、EXCLUSIONS、GOLDEN_PAIRS、_COMPAT 相容矩陣
```

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/health` | 健康檢查 |
| GET | `/api/catalog` | 基底、配料（含系列與過敏原）、可排除忌口 |
| POST | `/api/pairing` | body `{base, toppings[], exclude[]}` → 4–5 組配料兩兩組合，共 20 包 |

配對演算法（`pairing.py`）：移除含忌口過敏原的配料 → 剩不到 2 種回 422 → 兩兩算分（黃金組合 5 分，否則查系列相容矩陣，負分=衝突不配）→ 先讓每種配料都出場再依分數補滿 → 20 包平均分配。基底若含忌口只給 warning。
**配料、過敏原、分數都是網站示意資料**，非真實產品規格。

## 慣例與地雷

- **改文案只動 `content.ts`**；改配對規則只動 `pairing.py`。前端 `BaseKey` = `protein | fiber | classic`，前後端要一致。
- Tailwind 不能字串拼接 class，動態顏色要從 `theme.ts` 的完整 class 對照表取。
- 三色袋色碼同時存在 `index.css`（`--color-protein` 等）與 `theme.ts`（`baseHex`），改一個要改另一個。顏色已用 dataviz 驗證色盲可辨。
- 不要用 PowerShell 寫檔（會加 UTF-8 BOM，曾讓 Railpack build 失敗）；用 Write/Edit 工具或 Bash。
- `VITE_API_URL` 是 build 時寫入，改了要重新部署前端。後端 CORS 已允許 `oatnote.up.railway.app`。
- 手機版要檢查水平溢出（曾修過包裝袋與 Hero 數字卡溢出）。
- 驗證指令：`cd frontend && npm run typecheck && npm run lint && npm run build`。
- Git：push 前一定先問使用者；commit 不加任何 AI 署名。

## 進度紀錄

| 日期 | 內容 |
|---|---|
| 2026-12-09 | React + FastAPI 骨架、修 BOM、部署 Railway（兩個 service） |
| 2026-12-09 | 完成互動品牌網站全部區塊 + 智慧配對 API |
| 2026-12-09 | 換 favicon、完整 title 與 OG/social meta |
| 2026-12-09 | 修手機版包裝袋與 Hero 數字卡溢出；前端網址改為 oatnote.up.railway.app |
| 2026-12-12 | 換新電腦（無管理員權限）：Git、Node.js v26.15.0 皆裝在使用者目錄（`%LOCALAPPDATA%\Programs\`）；重建 `backend/.venv`、`npm ci`；typecheck／lint／build 全過 |

## 待辦 / 尚未做

- [ ] 自訂網域（已延後）：前端用根網域、後端用 `api.` 子網域，更新 `ALLOWED_ORIGINS` 與 `VITE_API_URL` 後重新部署前端
- [ ] 配對資料換成實際產品規格（目前為示意）
- [ ] 「第二個月起回饋閉環微調」與開箱回饋只是文案／前端示意，沒有後端實作
- [ ] OG 分享圖（如需要）
