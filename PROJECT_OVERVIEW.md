# OatNote 專案總覽（給下一次對話快速接手用）

> 最後更新：2026-12-18。每完成一段工作，請更新「進度紀錄」與「待辦」。最新 commit 請看 `git log`。

## 這是什麼

「脆脆念 OatNote」個人化機能燕麥脆片訂閱品牌的**單頁品牌網站**，核心是互動的《OatNote 飲食筆記》6 題配對與開箱回饋閉環。
繁體中文、手機優先。無資料庫、無 Docker、無登入、後端不存任何資料。
內容依 Google Doc《產品企劃書》分頁整理（品牌、市場、產品、客群包裝、行銷上市）。

- 前端：Vite 8 + React 19 + TypeScript 7 + Tailwind CSS v4（`@theme` 寫在 `index.css`），lint 用 oxlint
- 後端：FastAPI + Uvicorn，Python 3.12，pytest
- 線上：前端 https://oatnote.up.railway.app ／ 後端 https://backend-production-7c7f164f.up.railway.app
- GitHub：daniellife624/OatNote（public），push 到 `main` 即自動部署 Railway

本機啟動、檢查指令、環境變數、Railway 設定步驟都在 [README.md](README.md)，這裡不重複。

## 檔案地圖

```
frontend/
  index.html              # title、description、OG meta（og:image = /og.jpg）、字型（Noto Sans/Serif TC、Fraunces）
  public/og.jpg           # 社群分享圖 1200×630
  public/apple-touch-icon.png  # iPhone 加到主畫面的圖示 180×180（米色底 #fbf7f0、商標佔 60% 高）；主畫面名稱寫在 index.html 的 apple-mobile-web-app-title
  public/images/          # logo-mark(.png/.webp 透明商標，也是 favicon)、logo-full、product、box、stickers/<配料id>.webp
  src/
    App.tsx               # 區塊順序 = 頁面由上到下
    content.ts            # ★ 全站文案與產品資料（品牌、痛點、市場數據、客群、基底、10 配料、6 題問卷、方案、上市活動…）
    api.ts                # fetch 包裝 + 型別（Catalog / Note / Plan / Feedback），catalog 只抓一次
    store.ts / BoxProvider.tsx  # 共用 context：飲食筆記配出的那一盒（回饋區要用）
    theme.ts              # 三色袋 Tailwind class、色碼、tint()
    index.css             # Tailwind @theme：oat/ink/brand/accent、三色袋色、動畫 keyframes、paper-lines、grain
    hooks/useInView.ts / useCountUp.ts / useMediaQuery.ts / useCatalog.ts（目錄＋pairInfo 查兩配料合不合）
    components/
      ui.tsx              # Section、Reveal、Chip、Button、Sticker、PairStickers、Pouch（CSS 袋子）、Confetti、BaseTag
      icons.tsx           # 全站 SVG 圖示：Illus、UiIcon、Face（取代 emoji）
      Header.tsx / BackToTop.tsx / StickerMarquee.tsx
      DeviceShowcase.tsx  #devices   頁面最上方：筆電/平板/手機三台裝置，iframe 以真實寬度（1440/768/390）載入 /?embed=1 再縮放
      Hero.tsx            #top       標語、產品照＋視差貼紙、數字卡
      WhyOatNote.tsx      #why       4 張痛點翻牌 + MarketPanel
      MarketPanel.tsx                WHY NOW 四張互動圖卡：市場組成長條、纖維缺口（可補一包高纖）、減重 10 人圖、留存率對目標＋4 個趨勢
      Personas.tsx        #who       A/B/C 三客群 tabs
      Bases.tsx           #bases     三色袋點選 + 營養比一比長條圖
      Flavors.tsx         #flavors   風味貼紙牆（最佳拍檔/避雷）＋ 10×10 避雷配對矩陣（讀後端 catalog）
      Notebook.tsx        #note      ★ 6 題筆記本 wizard → POST /api/pairing；結果在 NoteResult.tsx
      NoteResult.tsx                  飲控人格、《OatNote 飲食備忘錄》、20 包 BoxGrid、驚喜包揭曉
      BoxGrid.tsx                     一盒 20 包的列表（結果、回饋共用）
      Engine.tsx          #engine    四道規則 + 三種裝盒
      Feedback.tsx        #feedback  標最愛＋3 滑桿 → POST /api/feedback → 下個月的盒子（沒寫筆記時用「小美」示範盒）
      Packaging.tsx       #box       雙層包裝（產品照）+ 撕貼紙互動
      Plans.tsx           #plans     2 方案 + 方案福利
      Launch.tsx          #launch    三階段上市、快閃站倒數、折扣碼複製＋輕體驗盒優惠卡
      About.tsx           #about     使命願景定位、4 價值；同檔 export Footer
backend/
  railway.json            # 啟動指令 + 健康檢查 /api/health
  app/main.py             # FastAPI、CORS（ALLOWED_ORIGINS）
  app/data.py             # ★ 資料：BASES、SERIES、TOPPINGS(10)、EXCLUSIONS(4)、BLACKLIST(16)/WHITELIST(29)、SIGNATURE、SURPRISE_POOL(5)；import 時自檢 16+29=45
  app/engine.py           # ★ 規則：make_plan（規則 1–3）、apply_feedback（規則 4）、備忘錄文字
  app/routers/pairing.py  # API 路由（薄層）
  tests/test_engine.py    # 13 個測試（含企劃書「小美」範例、隨機 400 組守規則）
```

## API

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/health` | 健康檢查 |
| GET | `/api/catalog` | 基底、系列、配料（tags/style/sweet）、忌口、黑白名單、驚喜池 |
| POST | `/api/pairing` | body `{need, ritual, toppings[], sweetness, exclude[], surprise}` → `Plan`（combos、memo、notes…） |
| POST | `/api/feedback` | body `{combos, exclude, sweet, crunch, full, favorite}` → 下個月 combos、dropped、next_notes、season_notes |

配對規則（`engine.py`）：
1. 忌口對應配料移除；排除堅果時經典慢釋脆 → 高纖順暢脆。
2. 只從 29 組白名單挑；勾 2 種且屬黑名單 → 422 並說明原因與替代。
3. 勾 2 種 → 1×20；勾 4–6 種 → 5×4（驚喜：4 自選＋1 驚喜池）；雙基底 → 高纖/高蛋白各 10（2 種）或 4 組×5。組合不夠以杏仁→草莓→藍莓→蔓越莓補位。勾 3 種 → 422。選組合：先讓每種配料出場，再依分數（招牌組合、Q2 吃法、Q4 甜度）。
4. 回饋：最愛倍增佔 2 格（擠掉最後一組）、太甜換低甜組合、容易餓加高飽足組合或改高蛋白基底；甜／脆／飽足寫入次季微調。

**配料、過敏原、分數都是企劃示意資料**，非真實產品規格。

## 慣例與地雷

- **改文案只動 `content.ts`**；改配對資料動 `data.py`、規則動 `engine.py`。配料 id（`red_oolong` 等）與 `BaseKey`（`protein|fiber|classic`）前後端要一致；貼紙檔名 = 配料 id。
- Tailwind 不能字串拼接 class，動態顏色要從 `theme.ts` 的完整 class 對照表取。
- 三色袋色碼同時存在 `index.css`（`--color-protein` 等）與 `theme.ts`（`baseHex`），改一個要改另一個。目前 protein `#1b8a63`／fiber `#cc951f`／classic `#a94a2b`（對應產品照的綠／米／棕袋），已用 dataviz validator 驗證色盲可辨；fiber 對比偏低，畫面上一律配文字標籤。
- **風味不可宣稱「台灣在地」**（蔓越莓台灣不產）；可寫實際產地（鹿野紅烏龍、大湖草莓），系列名照企劃書（「酸甜果香系」）。
- 品牌色取自商標：brand `#20664f`、accent `#c0603a`、ink `#1f3a31`。
- `?embed=1`：給 RWD 展示的 iframe 用，`App.tsx` 在這個模式下不渲染 DeviceShowcase 與 BackToTop（否則會無限套娃）。新增「只在主頁顯示」的東西也要看這個旗標。
- **不用 emoji**。圖示一律用 `components/icons.tsx`：`Illus`（48 格插畫圖示，商標同款線條＋赤陶小圓點）、`UiIcon`（24 格介面小圖示，currentColor）、`Face`（回饋表情）。新圖示加在同檔的 `ILLUS`／`UI` 表；`content.ts` 用 `icon: IllusName` 指定。
- 不要用 PowerShell 寫檔（會加 UTF-8 BOM，曾讓 Railpack build 失敗）；用 Write/Edit 工具或 Bash。
- `VITE_API_URL` 是 build 時寫入，改了要重新部署前端。後端 CORS 已允許 `oatnote.up.railway.app`。
- 手機版要檢查水平溢出。可用 Edge headless + playwright-core 量 `scrollWidth`（腳本放 scratchpad，不進 repo）。
- lint 要保持 0 warning（oxlint 會抓 setState-in-effect、render 中呼叫 Math.random/Date）。
- 驗證：`cd frontend && npm run typecheck && npm run lint && npm run build`；`cd backend && .venv/Scripts/python -m pytest`。
- Git：push 前一定先問使用者；commit 不加任何 AI 署名（也不要 Co-Authored-By）。
- 本機環境有兩台電腦，換機後先 `git pull`，再 `npm ci`、`pip install -r requirements-dev.txt`：
  - 公司電腦（無管理員權限，使用者 2611094）：Git、Node.js v26 裝在 `%LOCALAPPDATA%\Programs\`；Bash 裡若找不到 node，`export PATH="$PATH:/c/Users/2611094/AppData/Local/Programs/nodejs"`。
  - 家用電腦（使用者 user）：Node.js v24 在 `C:\Program Files\nodejs`、Python 3.12 在使用者目錄，直接可用。

## 進度紀錄

| 日期 | 內容 |
|---|---|
| 2026-12-09 | React + FastAPI 骨架、修 BOM、部署 Railway（兩個 service） |
| 2026-12-09 | 完成互動品牌網站全部區塊 + 智慧配對 API |
| 2026-12-09 | 換 favicon、完整 title 與 OG/social meta |
| 2026-12-09 | 修手機版包裝袋與 Hero 數字卡溢出；前端網址改為 oatnote.up.railway.app |
| 2026-12-12 | 換新電腦（無管理員權限）：Git、Node.js v26.15.0 裝在使用者目錄；重建 `backend/.venv`、`npm ci` |
| 2026-12-12 | 依《產品企劃書》大改版：10 配料＋16/29 黑白名單＋驚喜池的 OatNote Engine、6 題飲食筆記、回饋 API、pytest；前端全面重做（商標、產品照、貼紙、三色袋改色、配對矩陣、上市活動、OG 圖）；375/768/1440 無溢出 |
| 2026-12-12 | 全站 emoji 換成商標風格的 SVG 線條圖示（icons.tsx），回饋表情改為隨滑桿變化的繪製表情 |
| 2026-12-12 | 頁面最上方新增 RWD 展示列（筆電/平板/手機 iframe 即時載入首頁），桌機可在裝置內捲動 |
| 2026-12-12 | 裝置展示改細邊框＋鋁框、整列壓扁（筆電 16:9、平板/手機視窗變矮）、文案改投資人導向；裝盒示意與小袋子提高對比；頁尾移除兩行說明 |
| 2026-12-12 | 依企劃書修正：拿掉「在地風味」說法（蔓越莓非台灣產）；移除 Tone of Voice 區塊與 LINE 推播示意（改成折扣碼＋輕體驗盒優惠卡）；小袋子重畫成大袋同款縮小版 |
| 2026-12-12 | WHY NOW 市場區塊改成四張互動圖卡（MarketPanel.tsx），深色底配色（珊瑚 #d9734d／青綠 #3fa585／薰衣草 #a77fd0）已用 dataviz validator 驗證 |
| 2026-12-13 | 回饋改為網站上完成評分（拿掉 LINE 說法）；移除方案區的單盒毛利結構；插畫貼紙說明刪去「對照本月組合、收集彩蛋貼紙」 |
| 2026-12-14 | iPhone 加到主畫面：新增米色底 apple-touch-icon、名稱「脆脆念 OatNote」 |
| 2026-12-18 | 家用電腦同步到最新（pull 9 個 commit、補裝 pytest、`npm ci`）；pytest 13 passed，typecheck／lint／build 通過；公司電腦 `git status` 確認乾淨，之後主要在家用電腦開發；總覽修正與程式碼不符處 |

## 待辦 / 尚未做

- [ ] 自訂網域（已延後）：前端用根網域、後端用 `api.` 子網域，更新 `ALLOWED_ORIGINS` 與 `VITE_API_URL` 後重新部署前端
- [ ] 配對資料換成實際產品規格（目前為企劃示意）
- [ ] 回饋只算「下個月的盒子」，沒有儲存使用者資料（無資料庫）
- [ ] 上市活動的折扣碼、LINE 官方帳號領取是文案示意，未串金流／LINE
