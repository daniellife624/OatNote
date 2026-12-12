import { useCallback, useEffect, useMemo, useState } from 'react'
import { api, type Catalog } from '../api'
import type { ToppingKey } from '../content'

export type PairInfo = { ok: true; reason: string } | { ok: false; group: { title: string; reason: string } }

/** 讀取後端目錄，並提供「兩種配料合不合」的查詢 */
export function useCatalog() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    api
      .catalog()
      .then((c) => alive && setCatalog(c))
      .catch((e: Error) => alive && setError(e.message))
    return () => {
      alive = false
    }
  }, [attempt])

  const retry = useCallback(() => {
    setError(null)
    setAttempt((a) => a + 1)
  }, [])

  const lookup = useMemo(() => {
    const map = new Map<string, PairInfo>()
    if (!catalog) return map
    const key = (a: string, b: string) => [a, b].sort().join('|')
    catalog.whitelist.forEach((w) => map.set(key(...w.pair), { ok: true, reason: w.reason }))
    catalog.blacklist.forEach((b) => {
      const group = catalog.blacklist_groups.find((g) => g.key === b.group)!
      map.set(key(...b.pair), { ok: false, group })
    })
    return map
  }, [catalog])

  const pairInfo = useCallback(
    (a: ToppingKey, b: ToppingKey) => lookup.get([a, b].sort().join('|')),
    [lookup],
  )

  return { catalog, error, retry, pairInfo }
}
