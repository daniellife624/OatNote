import { useEffect, useRef, useState, type ReactNode } from 'react'
import { api, type Note } from '../api'
import {
  notebook,
  personalities,
  series,
  toppingMap,
  toppings,
  type ExclusionKey,
  type Need,
  type Ritual,
  type ToppingKey,
} from '../content'
import { useCatalog } from '../hooks/useCatalog'
import { useBox } from '../store'
import { Illus, UiIcon, type IllusName } from './icons'
import NoteResult from './NoteResult'
import { Button, Reveal, Section, Sticker } from './ui'

type Draft = {
  need: Need | null
  ritual: Ritual | null
  toppings: ToppingKey[]
  sweetness: 0 | 1 | 2
  exclude: ExclusionKey[]
  noneExcluded: boolean
  surprise: boolean | null
}

const EMPTY: Draft = {
  need: null,
  ritual: null,
  toppings: [],
  sweetness: 1,
  exclude: [],
  noneExcluded: false,
  surprise: null,
}

const validCount = (n: number) => n === 2 || (n >= 4 && n <= 6)

/** 選項卡片 */
function Option({
  selected,
  onClick,
  icon,
  title,
  children,
}: {
  selected: boolean
  onClick: () => void
  icon: IllusName
  title?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition active:scale-[0.98] ${
        selected
          ? 'border-brand bg-brand-soft shadow-md'
          : 'border-oat-200 bg-white hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-sm'
      }`}
    >
      <span
        className={`grid size-12 shrink-0 place-items-center rounded-xl transition duration-300 ${
          selected ? 'bg-white' : 'bg-oat-50'
        }`}
      >
        <Illus name={icon} size={34} className={`text-brand transition duration-300 ${selected ? 'scale-110' : ''}`} />
      </span>
      <span className="min-w-0 self-center">
        {title && <span className="block font-black">{title}</span>}
        <span className={title ? 'text-sm text-ink-soft' : 'font-bold'}>{children}</span>
      </span>
      <span
        className={`ml-auto grid size-6 shrink-0 place-items-center rounded-full border-2 text-xs text-white transition ${
          selected ? 'border-brand bg-brand' : 'border-oat-300'
        }`}
      >
        {selected && <UiIcon name="check" size={13} strokeWidth={3} />}
      </span>
    </button>
  )
}

export default function Notebook() {
  const { catalog, error: catalogError, retry, pairInfo } = useCatalog()
  const { plan, setResult } = useBox()
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Draft>(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const startedAt = useRef<number | null>(null)
  const [seconds, setSeconds] = useState<number | null>(null)
  const topRef = useRef<HTMLDivElement>(null)

  // 計時：從打開第一題開始，看看是不是真的 30 秒就能寫完
  useEffect(() => {
    if (step === 0 || step === 7) return
    const t = setInterval(() => {
      if (startedAt.current) setElapsed(Math.round((Date.now() - startedAt.current) / 1000))
    }, 500)
    return () => clearInterval(t)
  }, [step])

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((prev) => ({ ...prev, [k]: v }))
  // 配料含哪些忌口，以後端目錄為準
  const blockedBy = (t: ToppingKey, exclude: ExclusionKey[]) =>
    catalog?.toppings.find((x) => x.key === t)?.tags.some((tag) => exclude.includes(tag)) ?? false
  const usable = d.toppings.filter((t) => !blockedBy(t, d.exclude))
  const skipQ6 = usable.length === 2 || d.toppings.length === 2

  function go(next: number) {
    if (next === 6 && skipQ6) next = step < 6 ? 7 : 5
    if (next === 1 && startedAt.current === null) startedAt.current = Date.now()
    setStep(next)
    // 手機上換頁時把筆記本頂端捲回畫面
    const top = topRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (next === 7) void submit()
  }

  async function submit() {
    const note: Note = {
      need: d.need!,
      ritual: d.ritual ?? 'both',
      toppings: d.toppings,
      sweetness: d.sweetness,
      exclude: d.exclude,
      surprise: skipQ6 ? false : Boolean(d.surprise),
    }
    setLoading(true)
    setError(null)
    try {
      const p = await api.pairing(note)
      setResult(note, p)
      if (startedAt.current) setSeconds(Math.round((Date.now() - startedAt.current) / 1000))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }

  function restart() {
    setD(EMPTY)
    setResult(null, null)
    setError(null)
    setSeconds(null)
    setElapsed(0)
    startedAt.current = null
    setStep(0)
  }

  // ── 每一頁 ─────────────────────────────────────────
  const n = d.toppings.length
  const pairsOk = catalog
    ? usable.flatMap((a, i) => usable.slice(i + 1).map((b) => pairInfo(a, b))).filter((p) => p?.ok).length
    : 0
  const twoInfo = n === 2 ? pairInfo(d.toppings[0], d.toppings[1]) : undefined

  let canNext = true
  let page: ReactNode = null
  let label = ''
  let question = ''

  if (step === 1) {
    label = notebook.q1.label
    question = notebook.q1.q
    canNext = d.need !== null
    page = (
      <div className="grid gap-3 sm:grid-cols-2">
        {notebook.q1.options.map((o) => (
          <Option key={o.key} selected={d.need === o.key} onClick={() => set('need', o.key)} icon={o.icon} title={o.result}>
            {o.text}
          </Option>
        ))}
      </div>
    )
  } else if (step === 2) {
    label = notebook.q2.label
    question = notebook.q2.q
    canNext = d.ritual !== null
    page = (
      <div className="grid gap-3">
        {notebook.q2.options.map((o) => (
          <Option key={o.key} selected={d.ritual === o.key} onClick={() => set('ritual', o.key)} icon={o.icon}>
            {o.text}
          </Option>
        ))}
      </div>
    )
  } else if (step === 3) {
    label = notebook.q3.label
    question = notebook.q3.q
    canNext = validCount(n) && !(n === 2 && twoInfo && !twoInfo.ok)
    const boxType = n === 2 ? '專一命定盒' : n >= 4 ? '多樣輪替盒' : null
    page = (
      <div>
        <p className="text-sm text-ink-soft">{notebook.q3.hint}</p>
        <div className="mt-4 space-y-4">
          {series.map((s) => (
            <div key={s.key}>
              <p className="flex items-center gap-1.5 text-xs font-bold text-ink-soft">
                <Illus name={s.icon} size={22} />
                {s.name}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {toppings
                  .filter((t) => t.series === s.key)
                  .map((t) => {
                    const on = d.toppings.includes(t.key)
                    return (
                      <button
                        key={t.key}
                        type="button"
                        aria-pressed={on}
                        disabled={!on && n >= 6}
                        onClick={() =>
                          set('toppings', on ? d.toppings.filter((x) => x !== t.key) : [...d.toppings, t.key])
                        }
                        className={`flex items-center gap-1.5 rounded-full border-2 py-1 pr-3 pl-1 text-sm font-bold transition active:scale-95 disabled:opacity-35 ${
                          on ? 'border-brand bg-brand text-white shadow-md' : 'border-oat-200 bg-white hover:border-brand/40'
                        }`}
                      >
                        <Sticker k={t.key} size={30} className={on ? 'animate-wiggle' : ''} />
                        {t.name}
                      </button>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-white/80 p-4 text-sm" aria-live="polite">
          <p className="flex flex-wrap items-center gap-2 font-bold">
            <span className={`rounded-full px-2.5 py-0.5 ${validCount(n) ? 'bg-brand text-white' : 'bg-oat-200'}`}>
              已勾 {n} 種
            </span>
            <UiIcon name="arrowRight" size={14} className="text-ink-soft" />
            {boxType ?? (n === 3 ? '再勾 1 種開啟輪替盒，或退回 2 種專一盒' : '勾 2 種或 4–6 種')}
          </p>
          {n === 2 && twoInfo && (
            <p className={`mt-2 flex gap-1.5 ${twoInfo.ok ? 'text-brand' : 'text-accent'}`}>
              <UiIcon name={twoInfo.ok ? 'check' : 'cross'} size={16} strokeWidth={2.6} className="mt-0.5" />
              {twoInfo.ok
                ? `${toppingMap[d.toppings[0]].name} × ${toppingMap[d.toppings[1]].name}：${twoInfo.reason}`
                : `這兩種屬於「${twoInfo.group.title}」，換一種試試：${twoInfo.group.reason}`}
            </p>
          )}
          {n >= 4 && catalog && (
            <p className={`mt-2 flex gap-1.5 ${pairsOk >= 5 ? 'text-brand' : 'text-[#8a6410]'}`}>
              <UiIcon name={pairsOk >= 5 ? 'check' : 'alert'} size={16} strokeWidth={2.4} className="mt-0.5" />
              {pairsOk >= 5
                ? `避開衝突後可以配出 ${pairsOk} 組，夠排一盒 5 種輪替。`
                : `目前只配得出 ${pairsOk} 組不打架的組合，再多勾 1 種會更豐富；不勾也沒關係，系統會用杏仁脆片或果乾補齊。`}
            </p>
          )}
        </div>
      </div>
    )
  } else if (step === 4) {
    label = notebook.q4.label
    question = notebook.q4.q
    const o = notebook.q4.options[d.sweetness]
    page = (
      <div>
        <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
          <span key={d.sweetness} className="animate-pop mx-auto grid size-24 place-items-center rounded-full bg-brand-soft">
            <Illus name={o.icon} size={64} />
          </span>
          <p className="mt-3 text-xl font-black">{o.title}</p>
          <p className="mt-1 text-sm text-ink-soft">{o.text}</p>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={d.sweetness}
            aria-label="甜度"
            aria-valuetext={o.title}
            onChange={(e) => set('sweetness', Number(e.target.value) as 0 | 1 | 2)}
            className="mt-6 w-full"
          />
          <div className="mt-1 flex justify-between text-xs font-bold text-ink-soft">
            {notebook.q4.options.map((x, i) => (
              <button key={x.title} type="button" onClick={() => set('sweetness', i as 0 | 1 | 2)} className="hover:text-ink">
                {x.title.split('・')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  } else if (step === 5) {
    label = notebook.q5.label
    question = notebook.q5.q
    const lost = d.toppings.filter((t) => blockedBy(t, d.exclude))
    canNext = (d.exclude.length > 0 || d.noneExcluded) && validCount(usable.length)
    page = (
      <div>
        <div className="grid gap-3 sm:grid-cols-2">
          {notebook.q5.options.map((o) => {
            const on = d.exclude.includes(o.key)
            return (
              <Option
                key={o.key}
                selected={on}
                icon={o.icon}
                title={o.label}
                onClick={() =>
                  setD((prev) => ({
                    ...prev,
                    noneExcluded: false,
                    exclude: on ? prev.exclude.filter((x) => x !== o.key) : [...prev.exclude, o.key],
                  }))
                }
              >
                {o.hint}
              </Option>
            )
          })}
        </div>
        <div className="mt-3">
          <Option
            selected={d.noneExcluded}
            icon="plate"
            onClick={() => setD((prev) => ({ ...prev, exclude: [], noneExcluded: !prev.noneExcluded }))}
          >
            {notebook.q5.none}
          </Option>
        </div>
        <div aria-live="polite">
          {d.exclude.includes('nuts') && d.need === 'classic' && (
            <p className="animate-pop mt-4 rounded-2xl bg-fiber/15 p-3 text-sm">
              <UiIcon name="swap" size={15} className="mr-1.5 -mt-0.5 text-[#8a6410]" />
              經典慢釋脆內含扁桃仁片，會幫你換成無堅果的「高纖順暢脆」。
            </p>
          )}
          {lost.length > 0 && (
            <p className="animate-pop mt-4 rounded-2xl bg-accent/10 p-3 text-sm">
              <UiIcon name="ban" size={15} className="mr-1.5 -mt-0.5 text-accent" />
              會幫你拿掉：{lost.map((t) => toppingMap[t].name).join('、')}
              {!validCount(usable.length) && (
                <>
                  ，剩下 {usable.length} 種。
                  <button type="button" onClick={() => setStep(3)} className="ml-1 font-bold text-accent underline">
                    回 Q3 補選
                  </button>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    )
  } else if (step === 6) {
    label = notebook.q6.label
    question = notebook.q6.q
    canNext = d.surprise !== null
    page = (
      <div className="grid gap-3 sm:grid-cols-2">
        {notebook.q6.options.map((o) => (
          <Option key={String(o.key)} selected={d.surprise === o.key} onClick={() => set('surprise', o.key)} icon={o.icon} title={o.title}>
            {o.text}
          </Option>
        ))}
      </div>
    )
  }

  const totalQ = skipQ6 ? 5 : 6

  return (
    <Section
      id="note"
      eyebrow="SMART PAIRING"
      title={`《${notebook.title}》6 題，30 秒寫完`}
      intro="我們不喊浮誇的「AI 製造」，而是用一本飲食筆記，替你記住體態目標、吃法、口味和忌口。寫完馬上配出這個月的 20 包："
    >
      <Reveal>
        <div ref={topRef} className="scroll-mt-20">
          <div className="relative mx-auto max-w-4xl">
            {/* 筆記本：左側線圈 */}
            <div className="absolute top-8 bottom-8 -left-2 z-10 flex flex-col justify-between sm:-left-3" aria-hidden>
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className="block h-3 w-6 rounded-full border-2 border-ink/50 bg-oat-50 sm:w-7" />
              ))}
            </div>
            <div className="paper-lines relative min-h-[34rem] overflow-hidden rounded-[2rem] bg-[#fffdf8] py-6 pr-5 pl-8 shadow-[0_30px_60px_-30px_rgba(31,58,49,0.45)] ring-1 ring-oat-200 sm:py-10 sm:pr-10 sm:pl-14">
              <div className="absolute inset-y-0 left-6 w-px bg-accent/30 sm:left-10" aria-hidden />

              {step > 0 && step < 7 && (
                <div className="mb-6 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-oat-100">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-500"
                      style={{ width: `${(Math.min(step, totalQ) / totalQ) * 100}%` }}
                    />
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-xs font-bold tabular-nums shadow-sm">
                    <UiIcon name="clock" size={13} className="mr-1 -mt-0.5" />
                    {elapsed} 秒
                  </span>
                </div>
              )}

              {step === 0 && (
                <div className="animate-page flex min-h-[28rem] flex-col items-start justify-center">
                  <p className="font-display text-sm font-semibold tracking-[0.25em] text-accent">PAGE 01</p>
                  <h3 className="mt-2 font-serif text-3xl font-black text-brand-dark sm:text-4xl">打開你的 OatNote 第一頁</h3>
                  <p className="mt-5 max-w-xl text-lg leading-[2rem]">{notebook.welcome}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {(['protein', 'fiber', 'classic', 'dual'] as Need[]).map((k) => (
                      <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pr-3 pl-1.5 text-sm font-bold shadow-sm">
                        <Illus name={personalities[k].icon} size={22} />
                        {personalities[k].name}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-ink-soft">寫完順便測出你是哪一種飲控人格。</p>
                  <Button className="mt-8" onClick={() => go(1)} disabled={!catalog}>
                    開始寫筆記
                    <UiIcon name="arrowRight" size={17} />
                  </Button>
                  {catalogError && (
                    <p className="mt-4 text-sm text-accent">
                      {catalogError}
                      <button type="button" onClick={retry} className="ml-2 font-bold underline">
                        重試
                      </button>
                    </p>
                  )}
                </div>
              )}

              {step >= 1 && step <= 6 && (
                <div key={step} className="animate-page">
                  <p className="text-sm font-bold text-accent">
                    {label}・第 {Math.min(step, totalQ)} / {totalQ} 題
                  </p>
                  <h3 className="mt-1 mb-6 font-serif text-2xl leading-snug font-black text-balance sm:text-3xl">{question}</h3>
                  {page}
                  <div className="mt-8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => go(step - 1)}
                      className="rounded-full px-4 py-2 font-bold text-ink-soft hover:bg-oat-100"
                    >
                      <UiIcon name="arrowLeft" size={16} className="mr-1 -mt-0.5" />
                      上一題
                    </button>
                    <Button onClick={() => go(step + 1)} disabled={!canNext}>
                      {step === 6 || (step === 5 && skipQ6) ? (
                        <>
                          <UiIcon name="sparkle" size={17} />
                          幫我配一盒
                        </>
                      ) : (
                        <>
                          下一題
                          <UiIcon name="arrowRight" size={17} />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {step === 7 && (
                <div className="animate-page">
                  {loading && (
                    <div className="grid min-h-[28rem] place-items-center text-center">
                      <div>
                        <div className="flex justify-center gap-2">
                          {(['strawberry', 'cocoa', 'almond'] as ToppingKey[]).map((k, i) => (
                            <span key={k} className="animate-bounce" style={{ animationDelay: `${i * 120}ms` }}>
                              <Sticker k={k} size={48} />
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 font-bold">翻筆記、查避雷矩陣、排盒子中…</p>
                      </div>
                    </div>
                  )}
                  {error && (
                    <div className="grid min-h-[20rem] place-items-center text-center">
                      <div>
                        <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent/10 text-accent">
                          <UiIcon name="alert" size={30} strokeWidth={1.8} />
                        </span>
                        <p className="mt-3 max-w-md font-bold">{error}</p>
                        <div className="mt-5 flex justify-center gap-3">
                          <Button onClick={() => setStep(3)} variant="ghost">
                            回去改配料
                          </Button>
                          <Button onClick={() => void submit()}>再試一次</Button>
                        </div>
                      </div>
                    </div>
                  )}
                  {!loading && !error && plan && <NoteResult plan={plan} seconds={seconds} onRestart={restart} />}
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
