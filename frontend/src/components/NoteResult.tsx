import { useState } from 'react'
import type { Plan } from '../api'
import { bases, personalities, toppingMap } from '../content'
import BoxGrid, { type BoxRow } from './BoxGrid'
import { Illus, UiIcon } from './icons'
import { BaseTag, Button, Confetti } from './ui'

export default function NoteResult({
  plan,
  seconds,
  onRestart,
}: {
  plan: Plan
  seconds: number | null
  onRestart: () => void
}) {
  const [revealed, setRevealed] = useState(false)
  const [shaking, setShaking] = useState(false)
  const person = personalities[plan.need]
  const surprise = plan.combos.find((c) => c.kind === 'surprise')

  function reveal() {
    setShaking(true)
    setTimeout(() => {
      setShaking(false)
      setRevealed(true)
    }, 900)
  }

  const rows: BoxRow[] = plan.combos.map((c) => ({
    base: c.base,
    toppings: c.toppings,
    packs: c.packs,
    reason: c.reason,
    mystery: c.kind === 'surprise' && !revealed,
    tag:
      c.kind === 'filled'
        ? { text: '系統補位', className: 'bg-fiber/20 text-[#8a6410]' }
        : c.kind === 'surprise' && revealed
          ? { text: `驚喜・${c.surprise_title}`, className: 'bg-accent text-white' }
          : plan.box_type === 'dual'
            ? { text: bases.find((b) => b.key === c.base)!.short, className: 'bg-oat-100 text-ink' }
            : undefined,
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-accent">你的飲控人格是</p>
          <p className="animate-pop mt-1 flex items-center gap-3 font-serif text-3xl font-black text-brand-dark sm:text-4xl">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-soft">
              <Illus name={person.icon} size={40} />
            </span>
            {person.name}
          </p>
        </div>
        {seconds !== null && (
          <span className="animate-pop rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-white shadow">
            <UiIcon name="clock" size={15} className="mr-1.5 -mt-0.5" />
            {seconds} 秒寫完{seconds <= 30 ? '，真的 30 秒內！' : ''}
          </span>
        )}
      </div>
      <p className="text-ink-soft">{person.desc}</p>

      {/* 《OatNote 飲食備忘錄》卡片 */}
      <div className="relative rotate-[-0.6deg] rounded-2xl bg-white p-6 shadow-[0_12px_30px_-16px_rgba(31,58,49,0.45)] sm:p-8">
        <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-fiber/40" aria-hidden />
        <p className="font-display text-xs font-semibold tracking-[0.3em] text-accent">OATNOTE MEMO</p>
        <p className="mt-1 font-black">《OatNote 飲食備忘錄》</p>
        <p className="mt-3 font-serif text-base leading-[1.9rem] sm:text-lg sm:leading-[2rem]">{plan.memo}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {plan.bases.map((b) => (
            <BaseTag key={b} base={b} name={bases.find((x) => x.key === b)!.name} />
          ))}
          {plan.removed.length > 0 && (
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-bold">
              <UiIcon name="ban" size={12} className="mr-1 -mt-0.5 text-accent" />
              已排除 {plan.removed.map((t) => toppingMap[t].name).join('、')}
            </span>
          )}
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-lg font-black">這個月的 20 包</h4>
          <span className="text-sm text-ink-soft">
            {plan.box_type === 'single' ? '專一命定盒・1 組 × 20 包' : plan.box_type === 'dual' ? '雙基底混搭' : '多樣輪替盒・5 組 × 4 包'}
          </span>
        </div>
        <div className="relative mt-3 rounded-3xl bg-gradient-to-b from-[#ecd8b8] to-kraft p-3 shadow-inner sm:p-4">
          <BoxGrid rows={rows} animateKey={plan.memo} />
          {revealed && <Confetti />}
        </div>
        {surprise && !revealed && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-accent/10 p-4">
            <span className={`grid size-12 place-items-center rounded-xl bg-white ${shaking ? 'animate-shake' : ''}`}>
              <Illus name="gift" size={34} className="text-accent" />
            </span>
            <p className="min-w-0 flex-1 text-sm font-bold">盒子裡藏了 {surprise.packs} 包私心隱藏版，等不及開箱？</p>
            <Button onClick={reveal} disabled={shaking} className="py-2">
              {shaking ? '拆封中…' : '現在偷看'}
            </Button>
          </div>
        )}
        {surprise && revealed && (
          <p className="animate-pop mt-4 rounded-2xl bg-accent/10 p-4 text-sm leading-relaxed">
            <b className="text-accent">驚喜揭曉・{surprise.surprise_title}：</b>
            {surprise.reason}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/80 p-5">
          <p className="flex items-center gap-2 font-black">
            <UiIcon name="note" size={18} className="text-brand" />
            我們幫你記下的細節
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-soft">
            {plan.notes.map((n) => (
              <li key={n}>・{n}</li>
            ))}
            {plan.warnings.map((w) => (
              <li key={w} className="flex gap-1.5 text-accent">
                <UiIcon name="alert" size={15} className="mt-1" />
                {w}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-white/80 p-5">
          <p className="flex items-center gap-2 font-black">
            <UiIcon name="bowl" size={18} className="text-brand" />
            每包基底營養（40g）
          </p>
          <ul className="mt-2 space-y-2 text-sm">
            {plan.bases.map((k) => {
              const b = bases.find((x) => x.key === k)!
              return (
                <li key={k}>
                  <span className="font-bold">{b.name}</span>
                  <span className="block text-ink-soft">
                    蛋白質 {b.nutrition.protein}g・纖維 {b.nutrition.fiber}g・淨碳水 {b.nutrition.netCarbs}g
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button href="#feedback">
          開箱後給 3 秒回饋
          <UiIcon name="arrowRight" size={17} />
        </Button>
        <Button href="#plans" variant="ghost">
          看訂閱方案
        </Button>
        <button type="button" onClick={onRestart} className="rounded-full px-5 py-3 font-bold text-ink-soft hover:bg-oat-100">
          <UiIcon name="restart" size={16} className="mr-1.5 -mt-0.5" />
          重寫一本
        </button>
      </div>
      <p className="text-xs text-ink-soft">＊配料、過敏原與相容規則為網站示意資料，實際以產品標示為準。</p>
    </div>
  )
}
