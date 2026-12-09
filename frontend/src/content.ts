// 網站所有文案集中在這裡。組員要改文字，只需要改這個檔案。

export type BaseKey = 'protein' | 'fiber' | 'classic'

export const brand = {
  name: '脆脆念',
  en: 'OatNote',
  slogan: '每個月，替你惦記所有飲控細節，配出一盒剛剛好的燕麥脆片。',
  taglines: ['脆得剛剛好，念得剛剛好。', '你的每日口感與營養調頻師。'],
  nameStory:
    '「脆脆念」兼具燕麥脆片的「酥脆口感」與「碎碎念」的諧音聯想，將冷冰冰的營養計算轉化為「替你記掛飲食細節的貼心備忘」。',
  mission:
    '用「記得住細節」的智慧飲食搭配，讓忙碌的現代人不再需要在美味、健康與計算熱量之間妥協——把每天的飲食控制，變成一件輕鬆、不費力、且充滿開箱期待的日常小事。',
  vision:
    '成為台灣最具溫度與精準度的個人化機能輕食訂閱品牌，讓「懂你身體節奏的日常補給」走進每一個辦公桌與餐桌。',
}

export const specs = [
  { value: '40g', label: '單次充氮防潮隨手包' },
  { value: '20 包', label: '每盒，對齊一個月 20 個工作日' },
  { value: '4–5 種', label: '每盒風味組合輪替' },
]

export const painPoints = [
  {
    problem: '大包裝很快就受潮',
    quote: '台灣太潮濕，一大包燕麥脆片兩週就軟掉。',
    answer: '40g 單次充氮防潮隨手包，開袋即食、不沾手。',
  },
  {
    problem: '標榜健康，其實高糖低蛋白',
    quote: '翻過來一看全是糖漿和油脂，蛋白質少得可憐。',
    answer: '3 大機能基底，高蛋白控醣脆每包約 12g 蛋白質。',
  },
  {
    problem: '吃到最後就膩了',
    quote: '吃到最後剩一堆碎屑和我不吃的葡萄乾。',
    answer: '一盒 20 包、4–5 種組合輪替，工作日天天吃不膩。',
  },
]

export const personas = [
  {
    tag: 'Persona A',
    title: '時間被會議切碎的飲控上班族',
    profile: '25–35 歲都會女性，數位行銷／專案管理／行政職，重視體態與氣色，下班有運動習慣。',
    scene:
      '早上趕通勤常略過早餐或隨便買超商；下午三點半血糖下降、壓力大時想咬東西，卻怕吃洋芋片或喝手搖飲破功。',
    quote:
      '買了一大包燕麥脆片，結果台灣太潮濕兩週就軟掉，吃到最後剩一堆碎屑和我不吃的葡萄乾；我只想要一包打開就能吃、不沾手、不會胖又真的好吃的東西。',
  },
  {
    tag: 'Persona B',
    title: '精算巨量營養的體態管理族',
    profile: '24–38 歲健身與跑步愛好者，每週運動 3–4 次，對蛋白質與淨碳水高度敏感。',
    scene: '吃膩了水煮雞胸肉與乳清蛋白粉，想在訓練前後或追劇時找回「酥脆咀嚼感」的快樂。',
    quote:
      '市售燕麥脆片標榜健康，翻過來一看全是糖漿和油脂，蛋白質少得可憐；想要高蛋白又不想啃乾硬的蛋白棒，希望有像零食一樣爽脆、但營養標示真的過關的選擇。',
  },
]

// 三大細分客群（對應三種基底）
export const segments: {
  base: BaseKey
  title: string
  pain: string
  pitch: string
  flavors: string[]
}[] = [
  {
    base: 'protein',
    title: '精準飲控／減脂健身族',
    pain: '市售穀片蛋白質太低、糖分太高，想吃零食又怕破功。',
    pitch: '每包 12g 蛋白、40g 精準控卡，替代高熱量手搖飲或餅乾。',
    flavors: ['70% 黑可可碎 × 杏仁脆片', '椒鹽毛豆 × 海鹽黑胡椒腰果'],
  },
  {
    base: 'fiber',
    title: '忙碌都會女性／外食白領',
    pain: '外食蔬果不足、下午容易犯睏，大袋穀片在台灣潮濕氣候下兩週就軟掉。',
    pitch: '無麩質＋益生元菊苣纖維（8.5g 纖）、低 GI，常溫隨手包放辦公室抽屜隨時吃。',
    flavors: ['鹿野紅烏龍 × 烤玄米', '大湖凍乾草莓 × 無糖芒果丁'],
  },
  {
    base: 'classic',
    title: '高效日常／運動補給族',
    pain: '想要快速、方便，又比超商麵包更均衡的早餐。',
    pitch: '3 分鐘搭配豆漿或優格，就是一頓均衡早餐。',
    flavors: ['木柵鐵觀音 × 黑芝麻', '肉桂蜜蘋果 × 野生藍莓'],
  },
]

// 《你的飲控碎碎念診斷》：每個選項替一種類型加一分，最高分的類型就是結果
export const quiz = {
  title: '你的飲控碎碎念診斷',
  intro: '5 題就好，測出你的飲控類型，看看哪一種基底最懂你。',
  results: {
    protein: {
      name: '蛋白焦慮症',
      emoji: '💪',
      desc: '每一口都在算蛋白質，卻早就吃膩雞胸肉和乳清。你需要像零食一樣爽脆、營養標示真的過關的選擇。',
    },
    fiber: {
      name: '順暢卡關族',
      emoji: '🌿',
      desc: '外食吃不到菜、下午三點準時犯睏，肚子也常悶悶的。你需要好消化、飽足感持久、放抽屜也不怕受潮的日常補給。',
    },
    classic: {
      name: '下午三點嘴饞怪',
      emoji: '🍪',
      desc: '嘴巴一閒下來就想咬點脆脆的，又怕手搖飲和餅乾讓你破功。你需要一包份量剛剛好、香氣十足又耐吃的日常小點。',
    },
  } satisfies Record<BaseKey, { name: string; emoji: string; desc: string }>,
  questions: [
    {
      q: '下午三點，你的狀態是？',
      options: [
        { text: '嘴巴好寂寞，想咬點脆脆的', type: 'classic' },
        { text: '剛練完或等等要練，蛋白質還差一截', type: 'protein' },
        { text: '肚子悶悶的，眼皮好重', type: 'fiber' },
      ],
    },
    {
      q: '你的早餐通常是？',
      options: [
        { text: '超商麵包配咖啡，常常隨便解決', type: 'classic' },
        { text: '水煮蛋、乳清，巨量營養都算好了', type: 'protein' },
        { text: '常常跳過，或只喝一杯飲料', type: 'fiber' },
      ],
    },
    {
      q: '翻到營養標示，你第一眼看哪裡？',
      options: [
        { text: '熱量和糖', type: 'classic' },
        { text: '蛋白質', type: 'protein' },
        { text: '膳食纖維', type: 'fiber' },
      ],
    },
    {
      q: '你最怕哪種狀況？',
      options: [
        { text: '一大袋零食不小心整包吃完', type: 'classic' },
        { text: '吃了一堆，蛋白質卻沒補到', type: 'protein' },
        { text: '吃完脹脹的，下午狂想睡', type: 'fiber' },
      ],
    },
    {
      q: '一週運動幾次？',
      options: [
        { text: '偶爾走走路，想動但常常加班', type: 'classic' },
        { text: '3–4 次以上，風雨無阻', type: 'protein' },
        { text: '有在動，但最近外食多、作息亂', type: 'fiber' },
      ],
    },
  ] as { q: string; options: { text: string; type: BaseKey }[] }[],
}

export const plans = [
  {
    name: '14 日輕體驗盒',
    packs: 14,
    combos: '3 種風味組合',
    price: 650,
    deal: { label: '首購體驗價', price: 590 },
    perPack: '約 42–46 元',
    note: '第一次試試看，先找到你的剛剛好',
    highlight: false,
  },
  {
    name: '20 包標準月訂盒',
    packs: 20,
    combos: '4–5 種風味組合',
    price: 960,
    deal: { label: '續訂早鳥價', price: 890 },
    perPack: '約 44.5–48 元',
    note: '對齊一個月 20 個工作日，享免運',
    highlight: true,
  },
]

export const perks = {
  feedbackReward: '完成 3 秒回饋，即可解鎖「下個月免運」或「優先試吃新配料」資格。',
  seasonal: {
    title: '連續訂閱滿 3 個月，解鎖台灣季節限定配料',
    items: ['冬季：大湖草莓雙倍量', '夏季：屏東愛文芒果限量版'],
  },
}

export const values = [
  {
    zh: '被惦記的溫度',
    en: 'Thoughtful Care',
    desc: '把冰冷的營養算式，轉化成貼心的「碎碎念」叮嚀與開箱驚喜。',
  },
  {
    zh: '剛剛好哲學',
    en: 'Just-Right Balance',
    desc: '不過度甜膩、不過量包裝、不強迫飲食極端，追求能長期持續的均衡。',
  },
  {
    zh: '真實無負擔',
    en: 'Honest Nutrition',
    desc: '採用透明的原型穀物與台灣在地食材，拒絕以過多糖漿掩蓋風味。',
  },
  {
    zh: '持續進化',
    en: 'Always Tuning',
    desc: '沒有一成不變的標準配方，透過每一次回饋，陪著用戶的身體狀態一起微調。',
  },
]

export const bases: {
  key: BaseKey
  name: string
  target: string
  ingredients: string
  feature: string
  nutrition: { protein: number; fiber: number; netCarbs: number }
}[] = [
  {
    key: 'protein',
    name: '高蛋白控醣脆',
    target: '健身增肌、體態雕塑、減脂控卡族',
    ingredients:
      '烘焙大燕麥片、大豆／豌豆蛋白脆粒、南瓜籽、奇亞籽、赤藻糖醇＋羅漢果糖、高油酸葵花油',
    feature: '咬感扎實酥脆、低淨碳水、低精製糖，直接補齊市售穀片蛋白質偏低的缺口。',
    nutrition: { protein: 12, fiber: 4, netCarbs: 11.5 },
  },
  {
    key: 'fiber',
    name: '高纖順暢脆',
    target: '外食蔬果不足、消化道敏感、怕下午嗜睡的上班族',
    ingredients: '認證無麩質純燕麥片、三色藜麥脆粒、膨發蕎麥、黃金亞麻仁籽、益生元菊苣纖維、微甜寡糖',
    feature: '無麩質、高膳食纖維、低 GI，含水溶性益生元，飽足感持久且對消化道友善。',
    nutrition: { protein: 5, fiber: 8.5, netCarbs: 15 },
  },
  {
    key: 'classic',
    name: '經典慢釋脆',
    target: '一般上班族、學生、耐力運動前補給與日常均衡族',
    ingredients: '全穀大燕麥片、扁桃仁（杏仁）片、葵花籽、台灣龍眼蜜＋微焦黑糖、冷壓椰子油',
    feature: '碳水、優質脂肪與蛋白比例均衡，穀物與蜜糖烘焙香氣最自然、耐吃度最高。',
    nutrition: { protein: 5.5, fiber: 4.5, netCarbs: 19 },
  },
]

export const baseNote =
  '為確保常溫保存穩定性（降低油耗味）與低敏飲食需求，全系列採用耐氧化的高油酸葵花油或冷壓椰子油，並以植物蛋白脆粒取代乳清成分。'

export const packSpec = '40g 單包 ＝ 28–30g 機能基底 ＋ 10–12g 雙配料'

export const flavorProcess =
  '先將茶粉、可可與芝麻直接「烤進」燕麥脆塊中，再挑選水分含量極低（<5%）的乾燥配料進行充氮封裝，解決茶粉沉底與果乾受潮變軟的問題。'

export const flavors = [
  {
    series: '台灣茶韻系',
    emoji: '🍵',
    items: ['鹿野紅烏龍 × 烤玄米粒', '木柵鐵觀音 × 焙炒黑芝麻', '客家擂茶 × 綜合五穀脆'],
    highlight: '茶粉裹入燕麥烘焙不沉底，玄米與黑芝麻強化酥脆度與炭焙回甘感。',
    scene: '早晨搭配無糖豆漿或鮮奶，茶香濃郁耐浸泡',
  },
  {
    series: '在地果香系',
    emoji: '🍓',
    items: ['大湖凍乾草莓丁', '無糖愛文芒果乾丁', '肉桂蜜蘋果脆片 × 野生藍莓'],
    highlight: '低溫凍乾與無糖烘乾切丁，保留天然酸甜果香與酥鬆咬感，零額外糖負擔。',
    scene: '搭配無糖希臘優格或開袋直接單吃，酸甜解膩',
  },
  {
    series: '濃郁提神系',
    emoji: '☕',
    items: ['70% 黑可可碎粒 × 杏仁脆片', '深焙阿拉比卡咖啡脆豆'],
    highlight: '微苦大人味可可與焦糖拿鐵烘豆香氣，精準滿足減醣期對甜食的渴望。',
    scene: '午後三點辦公室搭配黑咖啡，提神且不犯睏',
  },
  {
    series: '鹹甜涮嘴系',
    emoji: '🥜',
    items: ['海鹽黑胡椒腰果碎', '椒鹽酥脆毛豆仁'],
    highlight: '打破燕麥只能吃甜的刻板印象，台灣外銷級毛豆低溫乾燥，自帶優質植物蛋白。',
    scene: '健身後快速補蛋白，或替代洋芋片的追劇零嘴',
  },
]

// 首頁示意盒的包裝小標籤用的短名稱
export const flavorShortNames: Record<string, string> = {
  '鹿野紅烏龍 × 烤玄米粒': '紅烏龍玄米',
  '木柵鐵觀音 × 焙炒黑芝麻': '鐵觀音芝麻',
  '客家擂茶 × 綜合五穀脆': '擂茶五穀',
  '大湖凍乾草莓丁': '凍乾草莓',
  '無糖愛文芒果乾丁': '愛文芒果',
  '肉桂蜜蘋果脆片 × 野生藍莓': '蘋果藍莓',
  '70% 黑可可碎粒 × 杏仁脆片': '可可杏仁',
  '深焙阿拉比卡咖啡脆豆': '深焙咖啡',
  '海鹽黑胡椒腰果碎': '海鹽腰果',
  '椒鹽酥脆毛豆仁': '椒鹽毛豆',
}

export const smartPairing = {
  intro:
    '我們不喊浮誇的「AI 製造」，而是用「智慧飲食筆記」替你記住體態目標、運動頻率與忌口清單。底層分兩階段運作：',
  phases: [
    {
      label: '第一個月',
      title: '有護欄的自由選配',
      desc: '先選擇機能基底與想吃的配料池（勾選 4–6 種喜歡的配料），系統依據「過敏原排除」與「風味相容矩陣」，自動兩兩配對成 4–5 種不踩雷、且營養達標的黃金組合。',
    },
    {
      label: '第二個月起',
      title: '回饋閉環動態微調',
      desc: '收集開箱後的甜度、脆度與飽足感回饋，自動微調次月配方比例——例如提高毛豆比例增加飽足感、或調整糖漿比例，越吃越懂你。',
    },
  ],
}

export const flow = [
  {
    time: '30 秒',
    title: '訂閱前的飲食筆記',
    desc: '選擇機能基底、勾選想吃的配料與過敏忌口，系統自動完成風味配對與防雷，鎖定首月 4–5 種組合。',
  },
  {
    time: '每月 20 包',
    title: '常溫配送到你手上',
    desc: '對齊 20 個工作日節奏，40g 獨立充氮防潮包裝，開袋即食不沾手。',
  },
  {
    time: '3 秒',
    title: '開箱後輕量回饋',
    desc: '掃描盒內 QR Code 連到 LINE 官方帳號，滑動評分甜度、脆度與配料比例並標記最愛口味，OatNote 自動更新你的筆記，作為下個月微調的依據。',
  },
]

export const packaging = [
  {
    layer: '單包層',
    sub: '20 包／盒',
    carrier: '三色公版防潮袋 ＋ 標籤機圖示貼紙',
    purpose: '降低包材與換線成本，精準標示口味與營養',
    desc: '依三大基底使用三款代表色的公版充氮防潮袋，一眼辨識機能屬性；封裝時以標籤機列印極簡圖示標籤，標示當包的「1 基底 × 2 配料」組合、關鍵營養與專屬小語。',
  },
  {
    layer: '盒裝層',
    sub: '每月 1 次',
    carrier: '開箱圖鑑 ＋ 專屬插畫貼紙',
    purpose: '集中預算創造開箱儀式感、風味對照與社群擴散',
    desc: '彩色插畫貼紙與視覺美學集中投入每月隨盒附上的「開箱圖鑑」，記錄與對照本月配出的 4–5 種專屬風味組合，創造開箱驚喜、收集樂趣與分享價值。',
  },
]
