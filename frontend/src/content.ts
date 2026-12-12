// 網站所有文案與產品資料集中在這裡。組員要改文字，只需要改這個檔案。
// 內容依《產品企劃書》整理；配對規則（黑白名單、驚喜池）的唯一來源是後端 backend/app/data.py。

import type { IllusName } from './components/icons'

export type BaseKey = 'protein' | 'fiber' | 'classic'
export type ToppingKey =
  | 'red_oolong'
  | 'black_sesame'
  | 'strawberry'
  | 'blueberry'
  | 'cranberry'
  | 'cinnamon_apple'
  | 'cocoa'
  | 'coffee'
  | 'almond'
  | 'edamame'
export type SeriesKey = 'tea' | 'fruit' | 'bold' | 'crunch'
export type Need = BaseKey | 'dual'
export type Ritual = 'dry' | 'soak' | 'both'
export type ExclusionKey = 'nuts' | 'caffeine' | 'cinnamon' | 'sesame'

export const brand = {
  name: '脆脆念',
  en: 'OatNote',
  slogan: '每個月，替你惦記所有飲控細節，配出一盒剛剛好的燕麥脆片。',
  taglines: ['脆得剛剛好，念得剛剛好。', '你的每日口感與營養調頻師。', '下午三點的救星，幫你記好了。'],
  nameStory:
    '「脆脆念」兼具燕麥脆片的「酥脆口感」與「碎碎念」的諧音聯想，把冷冰冰的營養計算，變成替你記掛飲食細節的貼心備忘。',
  mission:
    '用「記得住細節」的智慧飲食搭配，讓忙碌的現代人不再需要在美味、健康與計算熱量之間妥協——把每天的飲食控制，變成一件輕鬆、不費力、且充滿開箱期待的日常小事。',
  vision: '成為台灣最具溫度與精準度的個人化機能輕食訂閱品牌，讓「懂你身體節奏的日常補給」走進每一個辦公桌與餐桌。',
  positioning:
    '專為台灣 19–44 歲忙碌上班族與飲控族群打造的個人化機能燕麥脆片訂閱品牌，以「智慧飲食筆記」為核心，結合多元風味與防潮獨立隨手包。',
}

export const heroStats = [
  { value: '40g', label: '單次充氮防潮隨手包' },
  { value: '20 包', label: '對齊一個月 20 個工作日' },
  { value: '12g', label: '高蛋白控醣脆每包蛋白質' },
  { value: '10 款', label: '精選風味配料' },
]

// ── 痛點 → 解法（翻牌） ──────────────────────────────────────
export const painPoints = [
  {
    icon: 'soggy' as IllusName,
    problem: '大袋麥片兩週就潮掉',
    quote: '台灣太潮濕，開封沒多久就軟爛，吃到最後只剩碎屑。',
    answer: '40g 單次充氮防潮隨手包，開袋即食、不沾手，放辦公室抽屜也不怕。',
  },
  {
    icon: 'label' as IllusName,
    problem: '標榜健康，其實高糖低蛋白',
    quote: '翻過來一看全是糖漿和油脂，蛋白質少得可憐。',
    answer: '3 大機能基底，正面直接標示克數：高蛋白控醣脆每包約 12g 蛋白、高纖順暢脆約 8.5g 纖維。',
  },
  {
    icon: 'repeat' as IllusName,
    problem: '同一口味，吃三天就膩',
    quote: '健康食品口味都差不多，很難長期堅持。',
    answer: '10 款精選風味兩兩配對，一盒最多 5 種組合輪替，一週 5 個工作日天天不重複。',
  },
  {
    icon: 'calc' as IllusName,
    problem: '算熱量、背成分表好累',
    quote: '每天算蛋白質和碳水，比上班還累。',
    answer: '30 秒寫完飲食筆記，忌口和衝突口味系統幫你避開，開箱後 3 秒回饋，下個月自動微調。',
  },
]

// ── 市場數據（count-up 數字） ─────────────────────────────────
// 市場數據（WHY NOW 區塊的四張圖卡），數字皆出自企劃書〈當前市場趨勢〉
export const market = {
  size: {
    total: '1,000 億+',
    caption: '台灣零食、穀片與機能食品合計規模（元）',
    // 年度不同，僅作量級估算（零食、穀片為 2025 年；機能食品為 2021 年產值）
    parts: [
      { label: '機能性食品', value: 951, growth: '2012–21 年 CAGR 4.1%' },
      { label: '零食', value: 310, growth: '2019–25 年 CAGR 6.1%' },
      { label: '早餐穀片', value: 90, growth: '2019–25 年 CAGR 5.2%' },
    ],
    note: '年度不同，僅作量級估算',
  },
  fiber: {
    actual: 14.2,
    target: 26,
    boost: 8.5,
    caption: '19–44 歲每日膳食纖維平均攝取（g）',
    note: '只有「稍低活動量」建議量的 55%',
    boostLabel: '加一包高纖順暢脆',
  },
  diet: {
    caption: '過去半年嘗試減重的比例',
    groups: [
      { key: 'all', label: '19–44 歲', value: 42.2 },
      { key: 'female', label: '其中女性', value: 47.8 },
    ],
    note: '逾八成靠「飲食控制」，以少甜食、減澱粉為主',
  },
  retention: {
    actual: 27,
    goal: [35, 40] as [number, number],
    caption: '食品訂閱制的年度留存率',
    note: '我們用「下期即時調包數＋次季微調配方」的回饋閉環，目標拉到 35–40%',
  },
}

export const marketInsights = [
  { value: '10 億+', title: '蛋白質成顯學', desc: '超商高蛋白商品連續 3 年營收破 10 億，「蛋白質克數」成為選購第一眼。' },
  { value: '69.3%', title: '早午餐都在外面', desc: '19–44 歲早、午餐外食比例達 65.9% 與 69.3%，不吃早餐比例也最高。' },
  { value: '59%', title: '早餐預算很明確', desc: '外食早餐每餐花 50–100 元，單包 40–60 元剛好落在無痛帶。' },
  { value: '159 萬', title: '購買搬到線上', desc: '台灣線上零食買家 6 年翻倍，常溫訂閱制的時機成熟了。' },
]

export const marketSources =
  '資料來源：Statista Market Insights、衛福部國健署《110–114 年國民營養健康調查》與《國人膳食營養素參考攝取量（第八版）》、Compustat、Bloomberg、《經理人月刊》。'

// ── 三大客群 ────────────────────────────────────────────────
export const personas: {
  key: string
  base: BaseKey
  title: string
  tag: string
  age: string
  profile: string
  scene: string
  quote: string
  combos: [ToppingKey, ToppingKey][]
}[] = [
  {
    key: 'A',
    base: 'protein',
    title: '精準飲控／減脂健身族',
    tag: '健身常客 × 成分標籤控',
    age: '19–35 歲',
    profile: '規律重訓或運動，買零食前先翻包裝正面的蛋白質克數，執行「減澱粉、少甜食」飲控。',
    scene: '訓練後補能量、晚上追劇想咬東西時，渴望常溫即食、像零食一樣的爽脆咀嚼感。',
    quote: '雞胸肉跟乳清真的吃膩了，蛋白棒又乾又硬，減脂就不能吃得像零食嗎？',
    combos: [
      ['cocoa', 'almond'],
      ['almond', 'edamame'],
    ],
  },
  {
    key: 'B',
    base: 'fiber',
    title: '忙碌外食／久坐順暢族',
    tag: '外食上班族 × 午後解饞派',
    age: '25–44 歲',
    profile: '工作日早午餐高度依賴外食，整天久坐，蔬果與堅果攝取明顯不足。',
    scene: '下午 3 點半工作疲乏、血糖下降嘴饞時，需要打開即食、不沾手的防潮小包。',
    quote: '大袋麥片放兩週就潮掉軟爛，午後想咬點脆的又怕吃餅乾或喝手搖飲直接破功⋯',
    combos: [
      ['red_oolong', 'strawberry'],
      ['cinnamon_apple', 'coffee'],
    ],
  },
  {
    key: 'C',
    base: 'classic',
    title: '效率早餐／減量輕食族',
    tag: '通勤輕食族 × 精算日常派',
    age: '19–44 歲',
    profile: '每週固定吃早餐（平均 5.1 天），預算精算在 50–100 元內，採「三餐照吃但減量」。',
    scene: '早晨趕通勤只有 3 分鐘，倒進無糖豆漿或希臘優格就能出門的均衡補給。',
    quote: '早上趕時間常隨便吃或跳過，好想找快速又有飽足感的真食物！',
    combos: [
      ['black_sesame', 'almond'],
      ['red_oolong', 'blueberry'],
    ],
  },
]

// ── 三大機能基底 ────────────────────────────────────────────
export const bases: {
  key: BaseKey
  name: string
  short: string
  en: string
  target: string
  ingredients: string[]
  feature: string
  nutrition: { protein: number; fiber: number; netCarbs: number }
  highlight: string
}[] = [
  {
    key: 'protein',
    name: '高蛋白控醣脆',
    short: '高蛋白脆',
    en: 'PROTEIN',
    target: '健身增肌、體態雕塑、執行「減澱粉、少甜食」的飲控族',
    ingredients: ['烘焙大燕麥片', '大豆蛋白脆粒', '南瓜籽', '奇亞籽', '赤藻糖醇＋羅漢果糖', '高油酸葵花油'],
    feature: '咬感扎實酥脆、低淨碳水、低精製糖，正面明確標示蛋白質克數。',
    nutrition: { protein: 12, fiber: 4, netCarbs: 11.5 },
    highlight: '12g 蛋白質',
  },
  {
    key: 'fiber',
    name: '高纖順暢脆',
    short: '高纖脆',
    en: 'FIBER',
    target: '早午餐外食多、蔬果堅果吃不夠的久坐上班族',
    ingredients: ['認證無麩質純燕麥片', '三色藜麥脆粒', '膨發蕎麥', '黃金亞麻仁籽', '益生元菊苣纖維', '微甜寡糖'],
    feature: '無麩質、高纖、低 GI，單包補齊逾半日纖維缺口，飽足感持久、對消化道友善。',
    nutrition: { protein: 5, fiber: 8.5, netCarbs: 15 },
    highlight: '8.5g 膳食纖維',
  },
  {
    key: 'classic',
    name: '經典慢釋脆',
    short: '經典脆',
    en: 'CLASSIC',
    target: '每週固定吃早餐、追求日常無痛預算的通勤上班族',
    ingredients: ['全穀大燕麥片', '扁桃仁（杏仁）片', '葵花籽', '台灣龍眼蜜＋微焦黑糖', '冷壓椰子油'],
    feature: '碳水、優質脂肪與蛋白比例均衡，穀物與蜜糖烘焙香氣最自然、最耐吃。',
    nutrition: { protein: 5.5, fiber: 4.5, netCarbs: 19 },
    highlight: '均衡慢釋',
  },
]

export const baseNote =
  '為確保常溫保存穩定（降低油耗味）與低敏需求，全系列採耐氧化的高油酸葵花油或冷壓椰子油，並以植物蛋白脆粒取代乳清。'

export const packSpec = '40g 單包 ＝ 28–30g 機能基底 ＋ 10–12g 雙配料'

// ── 10 款配料 ───────────────────────────────────────────────
export const series: { key: SeriesKey; name: string; icon: IllusName; process: string; scene: string }[] = [
  {
    key: 'tea',
    name: '台灣茶韻與穀香系',
    icon: 'tea',
    process: '茶粉與芝麻粉裹入燕麥烘焙不沉底，強化酥脆度與炭焙回甘感。',
    scene: '早晨搭無糖豆漿或鮮奶',
  },
  {
    key: 'fruit',
    name: '酸甜果香系',
    icon: 'berry',
    process: '低溫凍乾與無糖烘乾切丁，保留天然酸甜與酥鬆／微 Q 咬感，零額外糖負擔。',
    scene: '搭無糖希臘優格或直接單吃',
  },
  {
    key: 'bold',
    name: '濃郁大人提神系',
    icon: 'bean',
    process: '微苦大人味可可與焦糖拿鐵烘豆香氣，精準滿足減醣期的甜點渴望。',
    scene: '午後三點配黑咖啡',
  },
  {
    key: 'crunch',
    name: '香脆堅果與台式鹹香系',
    icon: 'nut',
    process: '杏仁脆片薄脆百搭；外銷級毛豆低溫乾燥，自帶植物蛋白與台式鹹香硬脆。',
    scene: '追劇或健身後補蛋白',
  },
]

export const toppings: {
  key: ToppingKey
  name: string
  short: string
  series: SeriesKey
  desc: string
}[] = [
  { key: 'red_oolong', name: '鹿野紅烏龍', short: '紅烏龍', series: 'tea', desc: '台東鹿野焙火紅烏龍，茶粉烤進脆塊，回甘不沉底。' },
  { key: 'black_sesame', name: '焙炒黑芝麻', short: '黑芝麻', series: 'tea', desc: '炭焙黑芝麻香氣濃郁，泡進豆漿最對味。' },
  { key: 'strawberry', name: '大湖凍乾草莓', short: '凍乾草莓', series: 'fruit', desc: '苗栗大湖草莓低溫凍乾，酥鬆酸甜。' },
  { key: 'blueberry', name: '無加糖藍莓', short: '藍莓', series: 'fruit', desc: '無加糖烘乾，微酸帶一點 Q 勁。' },
  { key: 'cranberry', name: '無加糖蔓越莓', short: '蔓越莓', series: 'fruit', desc: '無加糖切丁，酸甜清爽不膩口。' },
  { key: 'cinnamon_apple', name: '肉桂蜜蘋果', short: '肉桂蘋果', series: 'fruit', desc: '蜜漬蘋果脆片撒上肉桂，像一口蘋果派。' },
  { key: 'cocoa', name: '70% 黑可可', short: '黑可可', series: 'bold', desc: '70% 黑可可微苦大人味，減醣期的甜點替身。' },
  { key: 'coffee', name: '深焙咖啡', short: '深焙咖啡', series: 'bold', desc: '焦糖拿鐵般的烘豆香，下午三點提神。' },
  { key: 'almond', name: '杏仁脆片', short: '杏仁', series: 'crunch', desc: '薄脆百搭，跟誰都合得來的萬用配角。' },
  { key: 'edamame', name: '椒鹽毛豆脆粒', short: '椒鹽毛豆', series: 'crunch', desc: '外銷級毛豆低溫乾燥，台式椒鹽鹹香硬脆。' },
]

export const toppingMap = Object.fromEntries(toppings.map((t) => [t.key, t])) as Record<
  ToppingKey,
  (typeof toppings)[number]
>

export const stickerSrc = (key: ToppingKey) => `/images/stickers/${key}.webp`

export const flavorProcess =
  '先把茶粉、咖啡、可可與黑芝麻直接「烤進」燕麥脆塊，再挑水分含量極低（<5%）的乾燥配料充氮封裝，解決茶粉沉底與果乾受潮變軟。'

// ── 《OatNote 飲食筆記》6 題 ────────────────────────────────
export const notebook = {
  title: 'OatNote 飲食筆記',
  welcome:
    '打開你的 OatNote 第一頁——不用算熱量，也不用背成分表。花 30 秒告訴我們你的工作日與飲控節奏，這個月的 20 包燕麥脆片，交給脆脆念幫你細心惦記。',
  q1: {
    label: 'Q1｜日常節奏',
    q: '這盒脆脆念，最常會在什麼樣的時刻陪你？',
    options: [
      {
        key: 'protein' as Need,
        icon: 'dumbbell' as IllusName,
        text: '正在減脂控醣、少吃精緻澱粉，或運動後想補充明確的蛋白質克數',
        result: '高蛋白控醣脆',
      },
      {
        key: 'fiber' as Need,
        icon: 'wheat' as IllusName,
        text: '早午餐常外食、蔬果堅果吃不夠，希望補滿纖維、下午不犯睏',
        result: '高纖順暢脆',
      },
      {
        key: 'classic' as Need,
        icon: 'bowl' as IllusName,
        text: '工作日早晨 3 分鐘配無糖豆漿／優格快速出門，或想找無負擔的減量點心',
        result: '經典慢釋脆',
      },
      {
        key: 'dual' as Need,
        icon: 'daynight' as IllusName,
        text: '早上想補纖維順暢、下午想補蛋白解饞，我全都要一點',
        result: '雙基底混搭（10 包高纖＋10 包高蛋白）',
      },
    ],
  },
  q2: {
    label: 'Q2｜食用儀式',
    q: '打開隨手包時，你通常怎麼吃？',
    options: [
      { key: 'dry' as Ritual, icon: 'pouch' as IllusName, text: '辦公室下午三點直接抓著吃！要喀滋不沾手的酥脆感' },
      { key: 'soak' as Ritual, icon: 'glass' as IllusName, text: '早晨倒進無糖豆漿、冰鮮奶或希臘優格裡' },
      { key: 'both' as Ritual, icon: 'swap' as IllusName, text: '兩種吃法我都要，看心情切換' },
    ],
  },
  q3: {
    label: 'Q3｜味蕾與配料池',
    q: '如果把口味寫進筆記本，哪些香氣與口感最讓你心動？',
    hint: '勾 2 種＝專一命定盒（整盒同一口味）；勾 4–6 種＝多樣輪替盒（5 種組合輪替）',
  },
  q4: {
    label: 'Q4｜甜度座標',
    q: '對你來說，剛剛好不膩的甜度大概在哪裡？',
    options: [
      { icon: 'leaf' as IllusName, title: '幾乎無甜・原味控', text: '偏好茶韻微苦、黑可可與鹹香毛豆／杏仁，果乾減量' },
      { icon: 'bubbletea' as IllusName, title: '微甜剛好・三分糖', text: '手搖飲微糖標準，果香與穀物烘焙甜味平衡' },
      { icon: 'honey' as IllusName, title: '幸福微醺・五分甜', text: '喜歡龍眼蜜、微焦黑糖與草莓／肉桂蘋果的香甜' },
    ],
  },
  q5: {
    label: 'Q5｜脆脆念的避雷清單',
    q: '有哪些成分，要幫你寫進「絕對不要出現」的備忘裡？',
    options: [
      { key: 'nuts' as ExclusionKey, icon: 'nut' as IllusName, label: '堅果類', hint: '杏仁脆片、經典慢釋脆內含扁桃仁片' },
      { key: 'caffeine' as ExclusionKey, icon: 'mug' as IllusName, label: '咖啡因', hint: '深焙咖啡、鹿野紅烏龍' },
      { key: 'cinnamon' as ExclusionKey, icon: 'cinnamon' as IllusName, label: '肉桂香氣', hint: '肉桂蜜蘋果' },
      { key: 'sesame' as ExclusionKey, icon: 'sesame' as IllusName, label: '芝麻', hint: '焙炒黑芝麻' },
    ],
    none: '我不挑食，交給你們配！',
  },
  q6: {
    label: 'Q6｜探索冒險度',
    q: '這盒 20 包裡，想留多少空間給意想不到的驚喜？',
    options: [
      { key: false, icon: 'shield' as IllusName, title: '安全牌萬歲', text: '每一組都精準命中我勾的配料，穩穩吃最安心' },
      { key: true, icon: 'gift' as IllusName, title: '留 1 格給驚喜', text: '4 組自選＋1 組脆脆念私心隱藏版跨界組合，開箱揭曉！' },
    ],
  },
}

/** 測驗結果的飲控人格（行銷活動《你的飲控碎碎念診斷》） */
export const personalities: Record<Need, { name: string; icon: IllusName; desc: string }> = {
  protein: {
    name: '蛋白焦慮症',
    icon: 'dumbbell',
    desc: '每一口都在算蛋白質，卻早就吃膩雞胸肉和乳清。你需要像零食一樣爽脆、標示真的過關的選擇。',
  },
  fiber: {
    name: '順暢卡關族',
    icon: 'wheat',
    desc: '外食吃不到菜、下午三點準時犯睏。你需要好消化、飽足感持久、放抽屜也不怕受潮的日常補給。',
  },
  classic: {
    name: '下午三點嘴饞怪',
    icon: 'cookie',
    desc: '嘴巴一閒下來就想咬點脆的，又怕手搖飲和餅乾讓你破功。你需要一包份量剛剛好、耐吃又不膩的日常小點。',
  },
  dual: {
    name: '早纖晚蛋白・全都要派',
    icon: 'daynight',
    desc: '早上要順暢、下午要補蛋白，你很清楚自己要什麼。一盒兩種基底，早晚各有任務。',
  },
}

// ── 背後的 OatNote Engine ───────────────────────────────────
export const engineRules = [
  {
    no: '01',
    title: '硬性過敏原排除',
    en: 'Hard Filter',
    desc: '先讀你的避雷清單，對應配料直接歸零。排除堅果時，連含扁桃仁片的經典慢釋脆也一起避開，改用無堅果基底。',
  },
  {
    no: '02',
    title: '16 組避雷黑名單',
    en: 'Compatibility Matrix',
    desc: '10 款配料共 45 種兩兩組合，硬性隔離 16 組會打架的搭配，只從 29 組驗證過的安全白名單裡挑。',
  },
  {
    no: '03',
    title: '雙軌裝盒＋驚喜池',
    en: 'Box Allocation',
    desc: '勾 2 種 → 1 組 × 20 包；勾 4–6 種 → 5 組 × 4 包。組合不夠時自動補位，想要驚喜就從 5 款私心跨界組合挑 1 款。',
  },
  {
    no: '04',
    title: '回饋閉環微調',
    en: 'Memory Loop',
    desc: '開箱後掃 QR Code 在 LINE 3 秒評分：最愛口味下期倍增成 8 包，太甜就換低甜組合，容易餓就加高飽足組合。',
  },
]

export const boxModes = [
  {
    title: '專一命定盒',
    formula: '勾 2 種配料',
    detail: '1 種組合 × 20 包',
    rows: [10, 10],
    desc: '鎖定單一命定口味的鐵粉，整批封裝零分裝。',
  },
  {
    title: '多樣輪替盒',
    formula: '勾 4–6 種配料',
    detail: '5 種組合 × 4 包',
    rows: [4, 4, 4, 4, 4],
    desc: '一週 5 個工作日天天不重複，產線永遠「4 包一疊 × 5 疊」。',
  },
  {
    title: '雙基底混搭',
    formula: 'Q1 選「全都要」',
    detail: '10 包高纖＋10 包高蛋白',
    rows: [10, 10],
    desc: '早上補纖維、下午補蛋白，兩種基底各司其職。',
  },
]

// ── 回饋 ───────────────────────────────────────────────────
export const feedbackCopy = {
  intro:
    '開箱後掃描盒內 QR Code，在 LINE 滑一滑就完成評分。最愛口味下期直接倍增，甜度、脆度、飽足感的回饋會累積起來，次季自動微調配方。',
  sliders: [
    { key: 'sweet', label: '甜度', ends: ['太淡', '太甜'] },
    { key: 'crunch', label: '脆度', ends: ['想更酥鬆', '想更脆'] },
    { key: 'full', label: '飽足感', ends: ['下午還是餓', '太撐了'] },
  ] as const,
  reward: '完成 3 秒回饋，次月升級 20 包標準月訂盒享續訂早鳥價 $890。',
}

// 還沒寫筆記的人，回饋區先用企劃書裡「小美」的那一盒示範
export const sampleNote = {
  who: '小美（29 歲外食上班族）的盒子',
  note: {
    need: 'fiber' as Need,
    ritual: 'both' as Ritual,
    toppings: ['red_oolong', 'cocoa', 'blueberry', 'almond'] as ToppingKey[],
    sweetness: 1 as 0 | 1 | 2,
    exclude: ['cinnamon'] as ExclusionKey[],
    surprise: true,
  },
}

// ── 包裝 ───────────────────────────────────────────────────
export const packaging = [
  {
    layer: '第一層｜單包日常消耗層',
    sub: '每盒 20 包 × 40g',
    carrier: '三色公版充氮防潮袋＋標籤機圖示貼紙',
    desc: '依三大基底分成三款公版防潮袋，免除 29 種組合各自印彩袋的開版與庫存成本；封裝時用標籤機即時印出口味圖示、蛋白質／纖維克數與貼心小語。',
    image: '/images/product.webp',
    alt: '高蛋白控醣脆隨手包與兩碗燕麥脆片',
  },
  {
    layer: '第二層｜盒裝開箱儀式層',
    sub: '每月配送 1 次',
    carrier: '設計款牛皮訂閱外盒＋插畫貼紙',
    desc: '把省下的單包彩印預算，集中投入每月隨盒附贈的插畫貼紙：對照本月組合、收集 5 款驚喜池的彩蛋貼紙，開箱就想拍照分享。',
    image: '/images/box.webp',
    alt: '牛皮訂閱外盒裝滿 20 包隨手包，旁邊是三色袋與 10 款風味貼紙',
  },
]

// ── 方案 ───────────────────────────────────────────────────
export const plans = [
  {
    name: '14 日輕體驗盒',
    packs: 14,
    combos: '2 種風味組合 × 7 包',
    price: 650,
    deal: { label: '首購體驗價', price: 590 },
    perPack: '約 42–46 元',
    note: '第一次試試看，先找到你的剛剛好',
    highlight: false,
  },
  {
    name: '20 包標準月訂盒',
    packs: 20,
    combos: '1×20 專一盒或 5×4 輪替盒',
    price: 960,
    deal: { label: '續訂早鳥價', price: 890 },
    perPack: '約 44.5–48 元',
    note: '對齊 20 個工作日，千元內常溫免運',
    highlight: true,
  },
]

export const planPerks = [
  '開箱 3 秒回饋，最愛口味下期倍增',
  '單包 40–60 元，落在早餐無痛預算帶',
  '常溫宅配／超商取貨免運',
]

// 20 包標準月訂盒（$960）的單盒結構
export const unitEconomics = {
  price: 960,
  parts: [
    { label: '食材與內包裝', value: 390, tone: 'cost' },
    { label: '外盒與插畫貼紙', value: 45, tone: 'cost' },
    { label: '物流與金流', value: 75, tone: 'cost' },
    { label: '單盒淨貢獻', value: 450, tone: 'profit' },
  ],
  margin: '54.7%',
  note: 'DTC 官網與 LINE 直銷，省下實體通路 30–40% 抽成；三色公版袋＋標籤機貼紙壓低包材成本。',
}

// ── 上市活動 ────────────────────────────────────────────────
export const launch = {
  eventStart: '2027-03-04T12:00:00+08:00',
  phases: [
    {
      when: '2027/2/4 – 3/3',
      title: '上市前預熱',
      where: '全台・IG／Threads／FB',
      desc: '《你的飲控碎碎念診斷》互動測驗：測出你是下午三點嘴饞怪、蛋白焦慮症還是順暢卡關族，綁定 LINE 領 14 日輕體驗盒 $590 早鳥資格＋加贈 2 包隱藏風味。',
    },
    {
      when: '2027/3/4 – 3/5',
      title: '台北快閃筆記站',
      where: '信義區・微風南山 1F 戶外廣場',
      desc: '現場盲測 3 款招牌口味，30 秒寫筆記免費帶走 1 包正貨，憑折扣碼現折 $60。',
    },
    {
      when: '2027/3/6 起',
      title: '私域再行銷與續訂',
      where: '全台會員・LINE 官方帳號',
      desc: '下午茶前哨 15:15 喚醒轉單，開箱回饋後升級 20 包標準月訂盒，享續訂早鳥價 $890。',
    },
  ],
  event: {
    name: '台北快閃筆記站',
    dates: '2027 年 3 月 4 日（四）– 3 月 5 日（五）',
    hours: ['12:00–14:00 午休補給', '15:30–19:00 下午茶與下班健身前補給'],
    place: '台北市信義區・微風南山 1F 戶外廣場（近松智路側）',
    steps: [
      { title: '現場盲測鎖脆感', desc: '免費試吃「椒鹽毛豆 × 杏仁」「紅烏龍 × 凍乾草莓」「70% 黑可可 × 杏仁」三大招牌。' },
      { title: '30 秒寫筆記領正貨', desc: '掃碼加入 LINE 官方帳號並完成飲食筆記，依你的專屬基底免費帶走 1 包 40g 正貨。' },
      { title: '快閃限定下單禮', desc: '輸入折扣碼訂 14 日輕體驗盒現折 $60（$590 免運），拍照標記再加贈 1 包隱藏版。' },
    ],
    code: 'TAIPEI60',
    codeNote: '14 日輕體驗盒現折 $60，優惠至 2027/3/12',
    offer: {
      plan: '14 日輕體驗盒',
      spec: '2 種風味組合 × 7 包',
      price: 650,
      deal: 590,
      perks: ['全台常溫宅配／超商取貨免運', '現場拍照標記官方帳號，加贈 1 包隱藏版', '開箱 3 秒回饋，次月升級月訂盒享 $890'],
    },
  },
}

// ── 品牌 ───────────────────────────────────────────────────
export const values = [
  { zh: '被惦記的溫度', en: 'Thoughtful Care', icon: 'letter' as IllusName, desc: '把冰冷的營養算式，轉化成貼心的「碎碎念」叮嚀與開箱驚喜。' },
  { zh: '剛剛好哲學', en: 'Just-Right Balance', icon: 'scale' as IllusName, desc: '不過度甜膩、不過量包裝、不強迫飲食極端，追求能長期持續的均衡。' },
  { zh: '真實無負擔', en: 'Honest Nutrition', icon: 'wheat' as IllusName, desc: '採用透明的原型穀物與食材，拒絕以過多糖漿掩蓋風味。' },
  { zh: '持續進化', en: 'Always Tuning', icon: 'sliders' as IllusName, desc: '沒有一成不變的標準配方，透過每一次回饋，陪著你的身體狀態一起微調。' },
]
