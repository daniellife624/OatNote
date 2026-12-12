import { useState, type ReactNode } from 'react'
import { market, marketInsights, marketSources } from '../content'
import { useCountUp } from '../hooks/useCountUp'
import { useInView } from '../hooks/useInView'
import { UiIcon } from './icons'
import { Reveal } from './ui'

/*
 * WHY NOW：四張小圖卡，每張說一個故事，都可以互動。
 * 深色底上的配色（已用 dataviz validator 以深色底驗證色盲可辨）：缺口／重點用珊瑚、
 * 我們的產品與目標用青綠、第三類用薰衣草；產業平均用中性灰。每個色塊旁一定有文字標籤。
 */

const CORAL = '#d9734d'
const TEAL = '#3fa585'
const LAVENDER = '#a77fd0'
const NEUTRAL = 'rgba(245,236,221,0.6)'

function Card({
  eyebrow,
  children,
  className = '',
  action,
}: {
  eyebrow: string
  children: ReactNode
  className?: string
  action?: ReactNode
}) {
  return (
    <div className={`flex flex-col rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 sm:p-6 ${className}`}>
      <div className="flex min-h-6 items-center justify-between gap-2">
        <p className="font-display text-[11px] font-semibold tracking-[0.25em] text-oat-300">{eyebrow}</p>
        {action}
      </div>
      {children}
    </div>
  )
}

function Big({ value, decimals = 0, suffix, start }: { value: number; decimals?: number; suffix: string; start: boolean }) {
  const v = useCountUp(value, start, 1300)
  return (
    <p className="mt-2 font-display text-5xl leading-none font-extrabold tabular-nums">
      {v.toLocaleString('zh-TW', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      <span className="ml-0.5 text-2xl">{suffix}</span>
    </p>
  )
}

/** ① 千億市場：三塊組成的堆疊長條，滑過看成長率 */
function SizeCard({ start }: { start: boolean }) {
  const [hover, setHover] = useState<number | null>(null)
  const { parts } = market.size
  const total = parts.reduce((s, p) => s + p.value, 0)
  const colors = [CORAL, TEAL, LAVENDER]
  return (
    <Card eyebrow="MARKET SIZE" className="lg:col-span-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <Big value={1000} suffix=" 億+" start={start} />
        <p className="text-sm font-bold text-oat-200">{market.size.caption}</p>
      </div>
      <div className="mt-6 flex h-11 w-full gap-[2px] overflow-hidden rounded-xl" role="img" aria-label="市場規模組成">
        {parts.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onClick={() => setHover(i)}
            className="h-full origin-left transition-[transform,opacity] duration-700 ease-out first:rounded-l-xl last:rounded-r-xl"
            style={{
              width: `${(p.value / total) * 100}%`,
              background: colors[i],
              transform: start ? 'scaleX(1)' : 'scaleX(0)',
              transitionDelay: `${i * 150}ms`,
              opacity: hover === null || hover === i ? 1 : 0.45,
            }}
            aria-label={`${p.label} 約 ${p.value} 億元，${p.growth}`}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-1 sm:grid-cols-3 sm:gap-2">
        {parts.map((p, i) => (
          <li
            key={p.label}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={`grid grid-cols-[1fr_auto] items-baseline gap-x-2 rounded-xl p-2.5 transition sm:block ${hover === i ? 'bg-white/10' : ''}`}
          >
            <span className="flex items-center gap-1.5 text-xs text-oat-200">
              <span className="size-2.5 rounded-sm" style={{ background: colors[i] }} />
              {p.label}
            </span>
            <span className="font-display text-xl font-extrabold sm:mt-0.5 sm:block">
              {i > 0 && '~'}
              {p.value}
              <span className="text-xs font-semibold"> 億</span>
            </span>
            <span className="col-span-2 text-[11px] text-oat-300 sm:block">{p.growth}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-3 text-[11px] text-oat-300">＊{market.size.note}</p>
    </Card>
  )
}

/** ② 纖維缺口：進度條，按一下補上一包高纖順暢脆 */
function FiberCard({ start }: { start: boolean }) {
  const [boost, setBoost] = useState(false)
  const f = market.fiber
  const pct = (x: number) => `${Math.min((x / f.target) * 100, 100)}%`
  const now = f.actual + (boost ? f.boost : 0)
  return (
    <Card eyebrow="FIBER GAP" className="lg:col-span-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <Big value={f.actual} decimals={1} suffix="g" start={start} />
        <p className="text-sm font-bold text-oat-200">{f.caption}</p>
      </div>

      <div className="relative mt-8">
        {/* 建議量標記 */}
        <span className="absolute -top-6 right-0 text-[11px] font-bold text-oat-200">建議 ~{f.target}g</span>
        <div className="flex h-5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full transition-[width] duration-1000 ease-out"
            style={{ width: start ? pct(f.actual) : '0%', background: CORAL }}
          />
          <div
            className="h-full border-l-2 border-ink transition-[width] duration-700 ease-out"
            style={{ width: boost ? pct(f.boost) : '0%', background: TEAL }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-oat-300">
          <span>平均 {f.actual}g（{Math.round((f.actual / f.target) * 100)}%）</span>
          {boost && (
            <span className="animate-pop font-bold" style={{ color: TEAL }}>
              ＋{f.boost}g → {now.toFixed(1)}g（{Math.round((now / f.target) * 100)}%）
            </span>
          )}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <p className="text-xs text-oat-300">{f.note}</p>
        <button
          type="button"
          onClick={() => setBoost((b) => !b)}
          aria-pressed={boost}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition active:scale-95 ${
            boost ? 'bg-white/10 text-oat-100' : 'text-ink'
          }`}
          style={boost ? undefined : { background: TEAL }}
        >
          <UiIcon name={boost ? 'restart' : 'sparkle'} size={15} />
          {boost ? '收回' : f.boostLabel}
        </button>
      </div>
    </Card>
  )
}

/** ③ 減重人口：10 個小人，切換全體／女性 */
function DietCard({ start }: { start: boolean }) {
  const [g, setG] = useState(0)
  const group = market.diet.groups[g]
  const filled = group.value / 10 // 10 個人裡有幾個
  return (
    <Card
      eyebrow="DIETING"
      action={
        <div className="flex shrink-0 rounded-full bg-white/10 p-0.5 text-[11px] font-bold whitespace-nowrap" role="tablist">
          {market.diet.groups.map((x, i) => (
            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={g === i}
              onClick={() => setG(i)}
              className={`rounded-full px-2 py-0.5 transition ${g === i ? 'bg-oat-50 text-ink' : 'text-oat-200'}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      }
    >
      <Big key={group.key} value={group.value} decimals={1} suffix="%" start={start} />
      <p className="mt-2 text-sm font-bold text-oat-200">{market.diet.caption}</p>
      <div className="mt-5 grid grid-cols-10 gap-0.5" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => {
          const fill = Math.max(0, Math.min(1, filled - i))
          return (
            <span key={i} className="relative block">
              <UiIcon name="person" size={24} className="h-auto w-full max-w-6 text-white/25" />
              <span
                className="absolute inset-0 transition-[clip-path] duration-700 ease-out"
                style={{ clipPath: `inset(0 ${start ? (1 - fill) * 100 : 100}% 0 0)`, transitionDelay: `${i * 60}ms` }}
              >
                <UiIcon name="person" size={24} strokeWidth={2.4} className="h-auto w-full max-w-6 text-[#d9734d]" />
              </span>
            </span>
          )
        })}
      </div>
      <p className="mt-auto pt-4 text-xs text-oat-300">{market.diet.note}</p>
    </Card>
  )
}

/** ④ 留存率：產業 27% 對比我們的目標 35–40% */
function RetentionCard({ start }: { start: boolean }) {
  const r = market.retention
  const W = 50 // 長條的滿格 = 50%
  return (
    <Card eyebrow="RETENTION">
      <Big value={r.actual} suffix="%" start={start} />
      <p className="mt-2 text-sm font-bold text-oat-200">{r.caption}</p>
      <div className="mt-5 space-y-3 text-xs">
        <div>
          <div className="mb-1 flex justify-between text-oat-300">
            <span>食品訂閱業平均</span>
            <span>{r.actual}%</span>
          </div>
          <div className="h-3 rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-[width] duration-1000 ease-out"
              style={{ width: start ? `${(r.actual / W) * 100}%` : '0%', background: NEUTRAL }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between font-bold" style={{ color: TEAL }}>
            <span>脆脆念目標</span>
            <span>
              {r.goal[0]}–{r.goal[1]}%
            </span>
          </div>
          <div className="relative h-3 rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-[width] delay-300 duration-1000 ease-out"
              style={{ width: start ? `${(r.goal[0] / W) * 100}%` : '0%', background: TEAL }}
            />
            <div
              className="absolute inset-y-0 rounded-r-full transition-opacity delay-1000 duration-700"
              style={{
                left: `${(r.goal[0] / W) * 100}%`,
                width: `${((r.goal[1] - r.goal[0]) / W) * 100}%`,
                background: `repeating-linear-gradient(45deg, ${TEAL} 0 3px, transparent 3px 6px)`,
                opacity: start ? 1 : 0,
              }}
            />
          </div>
        </div>
      </div>
      <p className="mt-auto pt-4 text-xs leading-relaxed text-oat-300">{r.note}</p>
    </Card>
  )
}

export default function MarketPanel() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Reveal className="mt-16">
      <div ref={ref} className="grain overflow-hidden rounded-[2rem] bg-ink p-5 text-oat-50 sm:p-10">
        <p className="font-display text-sm font-semibold tracking-[0.25em] text-oat-300">WHY NOW</p>
        <h3 className="mt-2 text-2xl font-black sm:text-3xl">台灣千億市場裡，一個還沒被填滿的缺口</h3>

        <div className="mt-8 grid gap-3 lg:grid-cols-4">
          <SizeCard start={inView} />
          <FiberCard start={inView} />
          <DietCard start={inView} />
          <RetentionCard start={inView} />
          {/* 四個趨勢：數字 + 一句話 */}
          <ul className="grid grid-cols-2 gap-3 lg:col-span-2">
            {marketInsights.map((m) => (
              <li key={m.title} className="rounded-3xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <p className="font-display text-2xl font-extrabold" style={{ color: CORAL }}>
                  {m.value}
                </p>
                <p className="mt-1 text-sm font-bold">{m.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-oat-300">{m.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-oat-300">{marketSources}</p>
      </div>
    </Reveal>
  )
}
