import { useState } from 'react'
import { bases, flavorProcess, flavors, type BaseKey } from '../content'
import { baseColor } from '../theme'
import { Chip, Reveal, Section } from './ui'

interface Label {
  id: number
  base: BaseKey
  flavor: string
  series: string
  note: string
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

export default function Flavors() {
  const [filter, setFilter] = useState<string>('全部')
  const [label, setLabel] = useState<Label | null>(null)

  const shown = filter === '全部' ? flavors : flavors.filter((f) => f.series === filter)

  function printLabel() {
    const series = pick(flavors)
    setLabel({
      id: Date.now(),
      base: pick(bases).key,
      flavor: pick(series.items),
      series: series.series,
      note: series.scene,
    })
  }

  const labelBase = label && bases.find((b) => b.key === label.base)!

  return (
    <Section
      id="flavors"
      eyebrow="1 BASE × 2 TOPPINGS"
      title="台灣在地風味庫"
      intro={`每包都是「1 種機能基底 ＋ 2 種配料」的黃金比例。${flavorProcess}`}
    >
      <div className="flex flex-wrap gap-2">
        {['全部', ...flavors.map((f) => f.series)].map((s) => (
          <Chip key={s} active={filter === s} onClick={() => setFilter(s)}>
            {s}
          </Chip>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((f, i) => (
          <Reveal key={f.series} delay={i * 80}>
            <article className="group h-full rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-3">
                <span className="text-4xl transition group-hover:scale-125 group-hover:rotate-12">{f.emoji}</span>
                <h3 className="text-xl font-black">{f.series}</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {f.items.map((item) => (
                  <li key={item} className="rounded-xl bg-oat-100 px-4 py-2 font-medium">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{f.highlight}</p>
              <p className="mt-3 text-sm font-bold">🕒 {f.scene}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* 標籤機：隨機抽一包 */}
      <Reveal className="mt-14">
        <div className="grid items-center gap-8 rounded-3xl bg-ink p-6 text-oat-50 sm:p-10 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">今天吃哪包？讓標籤機決定</h3>
            <p className="mt-3 leading-relaxed text-oat-300">
              每一包都由標籤機即時印出口味組合、關鍵營養與專屬小語。按下去，抽一包今天的命定口味。
            </p>
            <button
              type="button"
              onClick={printLabel}
              className="mt-6 rounded-full bg-oat-50 px-6 py-3 font-bold text-ink transition hover:-translate-y-0.5 active:scale-95"
            >
              🖨️ 印一張標籤
            </button>
          </div>

          <div className="min-h-56">
            <div className="mx-auto h-3 w-64 rounded-full bg-oat-300/40" />
            {label && labelBase ? (
              <div
                key={label.id}
                className="animate-print mx-auto -mt-1 w-64 rounded-b-lg border-2 border-dashed border-ink bg-oat-50 p-4 font-mono text-ink shadow-xl"
              >
                <div className="flex items-center justify-between text-xs">
                  <span>OATNOTE</span>
                  <span>40g</span>
                </div>
                <div className={`mt-2 h-1.5 rounded ${baseColor[label.base].bg}`} />
                <p className="mt-3 text-xs text-ink-soft">基底</p>
                <p className="font-bold">{labelBase.name}</p>
                <p className="mt-2 text-xs text-ink-soft">配料・{label.series}</p>
                <p className="font-bold">{label.flavor}</p>
                <p className="mt-2 text-xs">
                  蛋白質 {labelBase.nutrition.protein}g・纖維 {labelBase.nutrition.fiber}g
                </p>
                <p className="mt-3 border-t border-dashed border-ink-soft pt-2 text-xs">✎ {label.note}</p>
              </div>
            ) : (
              <p className="mt-10 text-center text-sm text-oat-300">標籤會從這裡印出來 ↑</p>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
