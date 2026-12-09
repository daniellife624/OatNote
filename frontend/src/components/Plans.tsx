import { useState } from 'react'
import { perks, plans } from '../content'
import { Reveal, Section } from './ui'

const MONTHS = 3

export default function Plans() {
  const [showDeal, setShowDeal] = useState(true)
  const [months, setMonths] = useState(0)
  const unlocked = months >= MONTHS

  return (
    <Section id="plans" eyebrow="PLANS" title="選一盒剛剛好的方案" className="bg-white/60">
      <div className="flex items-center gap-3">
        <span className={`text-sm font-bold ${showDeal ? 'text-ink-soft' : ''}`}>原價</span>
        <button
          type="button"
          role="switch"
          aria-checked={showDeal}
          onClick={() => setShowDeal((v) => !v)}
          className={`relative h-8 w-14 rounded-full transition ${showDeal ? 'bg-ink' : 'bg-oat-300'}`}
        >
          <span
            className={`absolute top-1 left-1 size-6 rounded-full bg-white shadow transition ${showDeal ? 'translate-x-6' : ''}`}
          />
        </button>
        <span className={`text-sm font-bold ${showDeal ? '' : 'text-ink-soft'}`}>首購／續訂優惠價</span>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <article
              className={`relative h-full rounded-3xl p-8 transition hover:-translate-y-1 ${
                p.highlight ? 'bg-ink text-oat-50 shadow-xl' : 'bg-white shadow-sm hover:shadow-lg'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 right-6 rounded-full bg-classic px-3 py-1 text-xs font-bold text-white">
                  主力方案
                </span>
              )}
              <h3 className="text-2xl font-black">{p.name}</h3>
              <p className={`mt-1 ${p.highlight ? 'text-oat-300' : 'text-ink-soft'}`}>{p.note}</p>

              <div className="mt-6 flex items-end gap-3">
                <p key={String(showDeal)} className="animate-pop text-5xl font-black tabular-nums">
                  {showDeal ? p.deal.price : p.price}
                  <span className="ml-1 text-lg font-bold">元</span>
                </p>
                {showDeal && <p className="pb-1 text-lg line-through opacity-50">{p.price} 元</p>}
              </div>
              <p className={`mt-1 h-5 text-sm font-bold ${p.highlight ? 'text-oat-300' : 'text-protein'}`}>
                {showDeal ? p.deal.label : ''}
              </p>

              <ul className={`mt-6 space-y-2 border-t pt-6 ${p.highlight ? 'border-white/15' : 'border-oat-200'}`}>
                <li>📦 {p.packs} 包 40g 隨手包</li>
                <li>🎨 {p.combos}</li>
                <li>🪙 換算每包 {p.perPack}</li>
              </ul>
              <p className={`mt-6 rounded-full py-3 text-center font-bold ${p.highlight ? 'bg-white/10' : 'bg-oat-100'}`}>
                即將開賣
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* 季節限定集章 */}
      <Reveal className="mt-14">
        <div className="grid items-center gap-8 rounded-3xl bg-oat-100 p-6 sm:p-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">{perks.seasonal.title}</h3>
            <ul className="mt-4 space-y-2">
              {perks.seasonal.items.map((item) => (
                <li key={item} className={`font-medium transition ${unlocked ? '' : 'blur-[3px] select-none'}`}>
                  🎁 {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">按「下個月」模擬續訂，集滿 3 個章看看會解鎖什麼。</p>
          </div>

          <div>
            <ol className="flex justify-center gap-4">
              {Array.from({ length: MONTHS }, (_, i) => (
                <li
                  key={i}
                  className={`grid size-20 place-items-center rounded-full border-4 border-dashed text-center text-sm font-bold transition ${
                    i < months ? 'animate-pop rotate-[-8deg] border-protein bg-white text-protein' : 'border-oat-300 text-ink-soft'
                  }`}
                >
                  {i < months ? '✔ 已訂' : `第 ${i + 1} 月`}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex justify-center gap-3">
              {unlocked ? (
                <>
                  <p className="animate-pop rounded-full bg-ink px-5 py-2 font-bold text-oat-50">🎉 季節限定已解鎖！</p>
                  <button type="button" onClick={() => setMonths(0)} className="text-sm font-bold text-ink-soft">
                    重來
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setMonths((m) => m + 1)}
                  className="rounded-full bg-ink px-6 py-2.5 font-bold text-oat-50 transition hover:-translate-y-0.5 active:scale-95"
                >
                  下個月 →
                </button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
