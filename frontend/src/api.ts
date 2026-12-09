import type { BaseKey } from './content'

export interface Topping {
  name: string
  series: string
  allergens: string[]
}

export interface Catalog {
  bases: { key: BaseKey; name: string }[]
  toppings: Topping[]
  exclusions: string[]
}

export interface Combo {
  toppings: [string, string]
  packs: number
  reason: string
  golden: boolean
}

export interface PairingResult {
  base: string
  nutrition: { protein: number; fiber: number; net_carbs: number }
  combos: Combo[]
  removed: string[]
  warnings: string[]
}

const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    // FastAPI 的錯誤會放在 detail：可能是字串，也可能是驗證錯誤的陣列
    const detail = data?.detail
    throw new Error(typeof detail === 'string' ? detail : '送出的資料格式不正確，請再試一次。')
  }
  return data as T
}

export const api = {
  catalog: () => request<Catalog>('/catalog'),
  pairing: (body: { base: BaseKey; toppings: string[]; exclude: string[] }) =>
    request<PairingResult>('/pairing', { method: 'POST', body: JSON.stringify(body) }),
}
