import { useState } from 'react'
import { baseNote, bases, packSpec, type BaseKey } from '../content'
import { useInView } from '../hooks/useInView'
import { baseColor, baseHex } from '../theme'
import { Pouch, Reveal, Section } from './ui'

const metrics = [
  { key: 'protein', label: '蛋白質', unit: 'g' },
  { key: 'fiber', label: '膳食纖維', unit: 'g' },
  { key: 'netCarbs', label: '淨碳水', unit: 'g' },
] as const

export default function Bases() {
  const [active, setActive] = useState<BaseKey>('protein')
  const [metric, setMetric] = useState<(typeof metrics)[number]['key']>('protein')
  const { ref, inView } = useInView<HTMLDivElement>()
  const b = bases.find((x) => x.key === active)!
  const max = Math.max(...bases.map((x) => x.nutrition[metric]))
  const unit = metrics.find((m) => m.key === metric)!

  return (
    <Section
      id="bases"
      eyebrow="3 FUNCTIONAL BASES"
      title="三大機能基底，三色袋一眼就認得"
      intro="對標衛福部第八版 DRIs，正面直接標示蛋白質與纖維克數。點袋子看看裡面有什麼："
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="flex h-full items-end justify-center gap-4 rounded-[2rem] bg-gradient-to-b from-oat-100 to-oat-200 px-4 pt-10 pb-6 sm:gap-8">
            {bases.map((x, i) => (
              <button
                key={x.key}
                type="button"
                onClick={() => setActive(x.key)}
                aria-pressed={active === x.key}
                className={`group flex w-24 flex-col items-center gap-3 transition sm:w-28 ${
                  active === x.key ? '-translate-y-3' : 'opacity-75 hover:-translate-y-1 hover:opacity-100'
                }`}
              >
                <Pouch
                  base={x.key}
                  label={x.short}
                  index={i}
                  height={active === x.key ? 150 : 130}
                  className="w-full transition-all duration-300"
                />
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${
                    active === x.key ? 'bg-ink text-oat-50' : 'bg-white'
                  }`}
                >
                  {x.name}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div key={active} className="animate-pop h-full rounded-[2rem] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-black">{b.name}</h3>
              <span className={`rounded-full px-3 py-1 text-sm font-black ${baseColor[b.key].soft}`}>{b.highlight}</span>
            </div>
            <p className="mt-1 font-display text-xs font-semibold tracking-[0.3em] text-ink-soft">{b.en}</p>
            <p className="mt-4 text-sm font-bold">適合</p>
            <p className="text-ink-soft">{b.target}</p>
            <p className="mt-4 text-sm font-bold">主要原料</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {b.ingredients.map((ing) => (
                <li key={ing} className="rounded-full bg-oat-100 px-3 py-1 text-sm">
                  {ing}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed">{b.feature}</p>
            <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
              {metrics.map((m) => (
                <div key={m.key} className="rounded-2xl bg-oat-50 p-3">
                  <dt className="text-xs text-ink-soft">{m.label}</dt>
                  <dd className="font-display text-2xl font-extrabold">
                    {b.nutrition[m.key]}
                    <span className="text-sm">g</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* 營養比一比 */}
      <Reveal className="mt-8">
        <div ref={ref} className="rounded-[2rem] border-2 border-oat-200 bg-white/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-black">每 40g 單包營養比一比</h3>
            <div className="flex gap-1 rounded-full bg-oat-100 p-1" role="tablist" aria-label="選擇營養素">
              {metrics.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  aria-selected={metric === m.key}
                  onClick={() => setMetric(m.key)}
                  className={`rounded-full px-3 py-1 text-sm font-bold transition ${
                    metric === m.key ? 'bg-white shadow-sm' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {bases.map((x) => {
              const v = x.nutrition[metric]
              return (
                <div key={x.key} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 sm:grid-cols-[8rem_1fr]">
                  <span className="text-sm font-bold">{x.name}</span>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-6 rounded-r-[4px] transition-[width] duration-700 ease-out"
                      style={{ width: inView ? `${(v / max) * 82}%` : '0%', background: baseHex[x.key] }}
                      title={`${x.name}：${unit.label} ${v}${unit.unit}`}
                    />
                    <span className="text-sm font-bold tabular-nums">
                      {v}
                      {unit.unit}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink-soft">
            {packSpec}。{baseNote}
          </p>
        </div>
      </Reveal>
    </Section>
  )
}
