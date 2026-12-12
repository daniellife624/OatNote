import { useState } from 'react'
import { boxModes, engineRules, type BaseKey } from '../content'
import { UiIcon } from './icons'
import { Pouch, Reveal, Section } from './ui'

export default function Engine() {
  const [active, setActive] = useState(0)
  return (
    <Section
      id="engine"
      eyebrow="OATNOTE ENGINE"
      title="背後的四道配對規則"
      intro="前台是一本溫柔的筆記，後台是一套嚴謹的規則引擎：先排除、再避雷、再裝盒，最後靠你的回饋越配越準。"
      className="grain bg-ink text-oat-50"
      dark
    >
      <div className="grid gap-3 md:grid-cols-4">
        {engineRules.map((r, i) => (
          <Reveal key={r.no} delay={i * 80}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`group relative h-full w-full rounded-3xl p-5 text-left transition ${
                active === i ? 'bg-oat-50 text-ink' : 'bg-white/8 hover:bg-white/15'
              }`}
            >
              <span className={`font-display text-4xl font-extrabold ${active === i ? 'text-accent' : 'text-oat-300/60'}`}>
                {r.no}
              </span>
              <p className="mt-2 text-lg font-black">{r.title}</p>
              <p className={`font-display text-xs tracking-[0.2em] ${active === i ? 'text-ink-soft' : 'text-oat-300'}`}>{r.en}</p>
              <p className={`mt-3 text-sm leading-relaxed ${active === i ? 'text-ink' : 'text-oat-200'}`}>{r.desc}</p>
              {i < engineRules.length - 1 && (
                <span className="absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full bg-accent text-xs text-white md:grid">
                  <UiIcon name="arrowRight" size={14} strokeWidth={2.4} />
                </span>
              )}
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <h3 className="text-xl font-black">三種裝盒方式</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {boxModes.map((m, mi) => (
            <div key={m.title} className="rounded-3xl bg-white/8 p-5">
              <p className="text-sm font-bold text-oat-300">{m.formula}</p>
              <p className="mt-1 text-xl font-black">{m.title}</p>
              <p className="font-bold text-fiber">{m.detail}</p>
              <div className="mt-4 space-y-1.5 rounded-2xl bg-oat-50 p-3 shadow-[inset_0_2px_6px_rgba(31,58,49,0.12)]">
                {m.rows.map((count, ri) => {
                  const base: BaseKey = mi === 2 ? (ri === 0 ? 'fiber' : 'protein') : 'protein'
                  return (
                    <div key={ri} className="flex flex-wrap gap-[3px]">
                      {Array.from({ length: count }, (_, k) => (
                        <Pouch key={k} base={base} index={k + ri} height={22} className="w-[13px] sm:w-[14px]" />
                      ))}
                    </div>
                  )
                })}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-oat-200">{m.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
