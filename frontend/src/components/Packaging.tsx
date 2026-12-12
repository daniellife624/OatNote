import { useState } from 'react'
import { packaging, toppings, type ToppingKey } from '../content'
import { Reveal, Section, Sticker } from './ui'

export default function Packaging() {
  const [peeled, setPeeled] = useState<Set<ToppingKey>>(new Set())

  return (
    <Section
      id="box"
      eyebrow="PACKAGING"
      title="單包務實，開箱有儀式感"
      intro="雙層包裝：單包用三色公版袋壓低成本，把預算集中投入每月隨盒附贈的插畫貼紙。"
      className="bg-white/50"
    >
      <div className="space-y-10">
        {packaging.map((p, i) => (
          <Reveal key={p.layer}>
            <div className={`grid items-center gap-6 lg:grid-cols-2 lg:gap-10 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="group overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(31,58,49,0.5)]">
                <img
                  src={p.image}
                  alt={p.alt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-accent">{p.sub}</p>
                <h3 className="mt-1 text-2xl font-black">{p.layer}</h3>
                <p className="mt-2 inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-bold text-brand-dark">{p.carrier}</p>
                <p className="mt-4 leading-relaxed text-ink-soft">{p.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="rounded-[2rem] bg-[#f7efe1] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-black">10 款風味插畫貼紙</h3>
              <p className="text-sm text-ink-soft">
                點一下撕起來貼貼看（已撕 {peeled.size} / 10）
                {peeled.size > 0 && (
                  <button type="button" onClick={() => setPeeled(new Set())} className="ml-2 font-bold text-accent underline">
                    貼回去
                  </button>
                )}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-5 gap-3 sm:gap-6">
              {toppings.map((t, i) => {
                const on = peeled.has(t.key)
                return (
                  <button
                    key={t.key}
                    type="button"
                    aria-pressed={on}
                    aria-label={`${t.name}貼紙`}
                    onClick={() =>
                      setPeeled((prev) => {
                        const next = new Set(prev)
                        if (on) next.delete(t.key)
                        else next.add(t.key)
                        return next
                      })
                    }
                    className="grid place-items-center"
                  >
                    <span
                      className="block transition duration-500 ease-out"
                      style={{
                        transform: on
                          ? `translateY(-10px) rotate(${i % 2 ? 9 : -9}deg) scale(1.12)`
                          : 'none',
                        filter: on ? 'drop-shadow(0 14px 10px rgba(31,58,49,0.3))' : 'none',
                      }}
                    >
                      <Sticker k={t.key} size={88} className="max-sm:size-14!" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
