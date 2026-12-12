import type { BaseKey, ExclusionKey, Need, Ritual, SeriesKey, ToppingKey } from './content'

// 型別對應後端 backend/app/engine.py 與 routers/pairing.py

export interface Catalog {
  bases: { key: BaseKey; name: string; short: string; allergens: ExclusionKey[] }[]
  series: { key: SeriesKey; name: string }[]
  toppings: { key: ToppingKey; name: string; series: SeriesKey; tags: ExclusionKey[]; style: Ritual; sweet: number }[]
  exclusions: { key: ExclusionKey; label: string; hint: string }[]
  whitelist: { pair: [ToppingKey, ToppingKey]; reason: string }[]
  blacklist: { pair: [ToppingKey, ToppingKey]; group: string }[]
  blacklist_groups: { key: string; title: string; reason: string }[]
  surprise_pool: { pair: [ToppingKey, ToppingKey]; title: string }[]
}

export interface Note {
  need: Need
  ritual: Ritual
  toppings: ToppingKey[]
  sweetness: 0 | 1 | 2
  exclude: ExclusionKey[]
  surprise: boolean
}

export interface Combo {
  base: BaseKey
  toppings: [ToppingKey, ToppingKey]
  packs: number
  reason: string
  kind: 'picked' | 'filled' | 'surprise'
  surprise_title: string | null
}

export interface Plan {
  need: Need
  bases: BaseKey[]
  base_switched: boolean
  box_type: 'single' | 'rotation' | 'dual'
  combos: Combo[]
  removed: ToppingKey[]
  notes: string[]
  warnings: string[]
  memo: string
}

export interface FeedbackInput {
  combos: Combo[]
  exclude: ExclusionKey[]
  sweet: number
  crunch: number
  full: number
  favorite: number | null
}

export interface NextCombo {
  base: BaseKey
  toppings: [ToppingKey, ToppingKey]
  packs: number
  status: 'favorite' | 'kept' | 'new' | 'boosted'
  reason: string
}

export interface FeedbackResult {
  combos: NextCombo[]
  dropped: string[]
  next_notes: string[]
  season_notes: string[]
}

const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE_URL}/api${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    })
  } catch {
    throw new Error('連不到配對服務，請檢查網路後再試一次。')
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    // FastAPI 的錯誤放在 detail：可能是字串，也可能是驗證錯誤的陣列
    const detail = data?.detail
    throw new Error(typeof detail === 'string' ? detail : '送出的資料格式不正確，請再試一次。')
  }
  return data as T
}

let catalogPromise: Promise<Catalog> | null = null

export const api = {
  /** 目錄只抓一次，多個區塊共用 */
  catalog: () => {
    catalogPromise ??= request<Catalog>('/catalog').catch((e) => {
      catalogPromise = null
      throw e
    })
    return catalogPromise
  },
  pairing: (note: Note) => request<Plan>('/pairing', { method: 'POST', body: JSON.stringify(note) }),
  feedback: (input: FeedbackInput) =>
    request<FeedbackResult>('/feedback', { method: 'POST', body: JSON.stringify(input) }),
}
