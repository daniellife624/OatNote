import { useState, type ReactNode } from 'react'
import type { Note, Plan } from './api'
import { BoxContext } from './store'

export default function BoxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ note: Note | null; plan: Plan | null }>({ note: null, plan: null })
  return (
    <BoxContext.Provider value={{ ...state, setResult: (note, plan) => setState({ note, plan }) }}>
      {children}
    </BoxContext.Provider>
  )
}
