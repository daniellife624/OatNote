import { useEffect, useRef, useState } from 'react'
import { api, type Catalog, type PairingResult } from '../api'
import { bases, smartPairing, type BaseKey } from '../content'
import { baseColor, comboColors } from '../theme'
import { Chip, Reveal, Section } from './ui'

const MIN = 4
const MAX = 6
const now = () => Date.now()

export default function PairingDemo() {
  const [catalog, setCatalog] = useState<Catalog | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [base, setBase] = useState<BaseKey>('protein')
  const [picked, setPicked] = useState<string[]>([])
  const [exclude, setExclude] = useState<string[]>([])
  const [result, setResult] = useState<PairingResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [seconds, setSeconds] = useState<number | null>(null)
  const startedAt = useRef<number | null>(null)

  useEffect(() => {
    api
      .catalog()
      .then(setCatalog)
      .catch(() => setLoadError(true))
  }, [])

  // 第一次操作時開始計時，看看是不是真的 30 秒就能完成
  function touch() {
    if (startedAt.current === null) startedAt.current = now()
  }

  function toggle(list: string[], item: string) {
    return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
  }

  async function submit() {
    setLoading(true)
    setError(null)
    try {
      const data = await api.pairing({ base, toppings: picked, exclude })
      setResult(data)
      if (startedAt.current !== null) setSeconds(Math.round((now() - startedAt.current) / 1000))
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setPicked([])
    setExclude([])
    setResult(null)
    setError(null)
    setSeconds(null)
    startedAt.current = null
  }

  const series = catalog ? [...new Set(catalog.toppings.map((t) => t.series))] : []
  const isExcluded = (name: string) =>
    catalog?.toppings.find((t) => t.name === name)?.allergens.some((a) => exclude.includes(a)) ?? false
  const canSubmit = picked.length >= MIN && picked.length <= MAX && !loading

  const box = result?.combos.flatMap((c, i) => Array.from({ length: c.packs }, () => i)) ?? []

  return (
    <Section id="note" eyebrow="SMART PAIRING" title="30 秒飲食筆記" intro={smartPairing.intro} className="bg-white/60">
      <div className="grid gap-4 md:grid-cols-2">
        {smartPairing.phases.map((p, i) => (
          <Reveal key={p.label} delay={i * 120}>
            <div className="h-full rounded-3xl border-2 border-oat-200 bg-white p-6">
              <p className="text-sm font-bold text-ink-soft">{p.label}</p>
              <h3 className="mt-1 text-xl font-black">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.desc}</p>
              <a href={i === 0 ? '#try' : '#feedback'} className="mt-3 inline-block text-sm font-bold underline-offset-4 hover:underline">
                {i === 0 ? '↓ 馬上試試' : '↓ 試試 3 秒回饋'}
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <div id="try" className="scroll-mt-20 rounded-3xl bg-white p-6 shadow-lg sm:p-10">
          {loadError && (
            <p className="rounded-2xl bg-protein/10 p-4 text-sm">
              目前連不到配對服務，請稍後再試。（開發時請確認 FastAPI 有在 http://localhost:8000 執行）
            </p>
          )}
          {!catalog && !loadError && <p className="text-ink-soft">載入配料清單中…</p>}

          {catalog && (
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div className="space-y-8">
                <div>
                  <h3 className="font-black">
                    <span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-ink text-sm text-oat-50">1</span>
                    選一種機能基底
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {bases.map((b) => (
                      <Chip
                        key={b.key}
                        active={base === b.key}
                        activeClass={`${baseColor[b.key].bg} border-transparent text-white`}
                        onClick={() => {
                          touch()
                          setBase(b.key)
                        }}
                      >
                        {b.name}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center justify-between font-black">
                    <span>
                      <span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-ink text-sm text-oat-50">2</span>
                      勾選想吃的配料
                    </span>
                    <span className={`text-sm ${picked.length >= MIN ? 'text-fiber' : 'text-ink-soft'}`}>
                      {picked.length} / {MIN}–{MAX} 種
                    </span>
                  </h3>
                  <div className="mt-3 space-y-3">
                    {series.map((s) => (
                      <div key={s}>
                        <p className="mb-1.5 text-xs font-bold text-ink-soft">{s}</p>
                        <div className="flex flex-wrap gap-2">
                          {catalog.toppings
                            .filter((t) => t.series === s)
                            .map((t) => {
                              const on = picked.includes(t.name)
                              const blocked = isExcluded(t.name)
                              return (
                                <Chip
                                  key={t.name}
                                  active={on}
                                  disabled={!on && picked.length >= MAX}
                                  onClick={() => {
                                    touch()
                                    setPicked((p) => toggle(p, t.name))
                                  }}
                                >
                                  <span className={blocked ? 'line-through opacity-60' : ''}>{t.name}</span>
                                </Chip>
                              )
                            })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-black">
                    <span className="mr-2 inline-grid size-7 place-items-center rounded-full bg-ink text-sm text-oat-50">3</span>
                    有不吃或過敏的嗎？
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {catalog.exclusions.map((x) => (
                      <Chip
                        key={x}
                        active={exclude.includes(x)}
                        activeClass="bg-protein border-transparent text-white"
                        onClick={() => {
                          touch()
                          setExclude((e) => toggle(e, x))
                        }}
                      >
                        {exclude.includes(x) ? '✕ ' : ''}
                        {x}
                      </Chip>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!canSubmit}
                    className="rounded-full bg-ink px-7 py-3 font-bold text-oat-50 shadow-lg transition hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:translate-y-0"
                  >
                    {loading ? '配對中…' : '✨ 幫我配一盒'}
                  </button>
                  <button type="button" onClick={reset} className="rounded-full px-5 py-3 font-bold text-ink-soft hover:bg-oat-100">
                    重來
                  </button>
                </div>
                {error && <p className="rounded-2xl bg-protein/10 p-4 text-sm">{error}</p>}
              </div>

              {/* 結果 */}
              <div className="rounded-3xl bg-oat-100 p-6">
                {!result ? (
                  <div className="grid h-full min-h-72 place-items-center text-center text-ink-soft">
                    <div>
                      <p className="text-5xl">📝</p>
                      <p className="mt-3">勾好配料後，這裡會出現你的專屬一盒</p>
                    </div>
                  </div>
                ) : (
                  <div key={JSON.stringify(result)} className="animate-pop">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-black">你的一盒：{result.base}</h3>
                      {seconds !== null && (
                        <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-bold">⏱ {seconds} 秒完成</span>
                      )}
                    </div>

                    <ul className="mt-4 grid grid-cols-10 gap-1" aria-label="一盒 20 包的組合分布">
                      {box.map((comboIndex, i) => (
                        <li
                          key={i}
                          className="animate-pop grid aspect-[3/4] place-items-center rounded text-[10px] font-bold text-white"
                          style={{ backgroundColor: comboColors[comboIndex], animationDelay: `${i * 30}ms` }}
                        >
                          {comboIndex + 1}
                        </li>
                      ))}
                    </ul>

                    <ol className="mt-5 space-y-2">
                      {result.combos.map((c, i) => (
                        <li key={c.toppings.join()} className="flex gap-3 rounded-2xl bg-white p-3">
                          <span
                            className="grid size-7 shrink-0 place-items-center rounded-lg text-sm font-bold text-white"
                            style={{ backgroundColor: comboColors[i] }}
                          >
                            {i + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-bold">
                              {c.toppings.join(' × ')}
                              {c.golden && <span className="ml-1 text-classic" title="品牌經典組合">★</span>}
                            </p>
                            <p className="text-xs text-ink-soft">{c.reason}</p>
                          </div>
                          <span className="shrink-0 text-sm font-bold tabular-nums">{c.packs} 包</span>
                        </li>
                      ))}
                    </ol>

                    <p className="mt-4 text-xs text-ink-soft">
                      基底預估營養（每包）：蛋白質 {result.nutrition.protein}g・膳食纖維 {result.nutrition.fiber}g・淨碳水{' '}
                      {result.nutrition.net_carbs}g
                    </p>
                    {result.removed.length > 0 && (
                      <p className="mt-2 text-sm">🚫 已幫你排除：{result.removed.join('、')}</p>
                    )}
                    {result.warnings.map((w) => (
                      <p key={w} className="mt-2 text-sm">
                        ⚠️ {w}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Reveal>
      <p className="mt-3 text-xs text-ink-soft">＊配對規則與過敏原標示為網站示意，實際以產品標示為準。</p>
    </Section>
  )
}
