import { createContext, useContext } from 'react'
import type { Note, Plan } from './api'

/** 飲食筆記配出來的那一盒，回饋區也要用，所以放在共用的 context（Provider 在 BoxProvider.tsx） */
export interface BoxState {
  note: Note | null
  plan: Plan | null
  setResult: (note: Note | null, plan: Plan | null) => void
}

export const BoxContext = createContext<BoxState | null>(null)

export function useBox() {
  const ctx = useContext(BoxContext)
  if (!ctx) throw new Error('useBox 必須包在 BoxProvider 裡')
  return ctx
}
