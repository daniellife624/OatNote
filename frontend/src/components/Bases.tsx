import { useState } from 'react'
import { baseNote, bases, packSpec, type BaseKey } from '../content'
import { baseColor } from '../theme'
import { Reveal, Section } from './ui'

const nutrients = [
  { key: 'protein', label: '蛋白質' },
  { key: 'fiber', label: '膳食纖維' },
  { key: 'netCarbs', label: '淨碳水' },
] as const

// 三種營養素共用同一把尺，長條才能互相比較
const SCALE_MAX = 20

export default function Bases() {
  const [selected, setSelected] = useState<BaseKey>('protein')
  const base = bases.find((b) => b.key === selected)!
  const color = baseColor[selected]

  return (
    <Section
      id="bases"
      eyebrow="3 FUNCTIONAL BASES"
      title="三大標準化機能基底"
      intro={baseNote}
      className="bg-white/60"
    >
      <div className="flex flex-wrap gap-3" role="tablist">
        {bases.map((b) => (
          <button
            key={b.key}
            type="button"
            role="tab"
            aria-selected={b.key === selected}
            onClick={() => setSelected(b.key)}
            className={`flex items-center gap-2 rounded-2xl border-2 px-5 py-3 font-bold transition active:scale-95 ${
              b.key === selected
                ? `${baseColor[b.key].bg} border-transparent text-white shadow-lg`
                : 'border-oat-300 bg-white hover:border-ink'
            }`}
          >
            <span className={`size-3 rounded-sm ${b.key === selected ? 'bg-white' : baseColor[b.key].bg}`} />
            {b.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div key={selected} className={`animate-pop rounded-3xl p-6 sm:p-8 ${color.soft}`}>
          <p className={`text-sm font-bold ${color.text}`}>適合族群</p>
          <p className="mt-1 text-xl font-black">{base.target}</p>

          <p className="mt-6 text-sm font-bold text-ink-soft">主要原料</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {base.ingredients.split('、').map((item) => (
              <li key={item} className="rounded-full bg-white px-3 py-1 text-sm shadow-sm">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm font-bold text-ink-soft">口感與營養特色</p>
          <p className="mt-1 leading-relaxed">{base.feature}</p>
          <p className="mt-6 text-xs text-ink-soft">{packSpec}</p>
        </div>

        <Reveal>
          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h3 className="font-black">預估營養比較</h3>
            <p className="text-xs text-ink-soft">每 40g 單包基底・點上方按鈕切換</p>
            <div className="mt-6 space-y-6">
              {nutrients.map((n) => (
                <div key={n.key}>
                  <p className="mb-2 text-sm font-bold">{n.label}</p>
                  <ul className="space-y-1.5">
                    {bases.map((b) => {
                      const value = b.nutrition[n.key]
                      const isSelected = b.key === selected
                      return (
                        <li
                          key={b.key}
                          className="grid cursor-pointer grid-cols-[5.5rem_1fr_3rem] items-center gap-2 text-xs"
                          onClick={() => setSelected(b.key)}
                          title={`${b.name}：${n.label} 約 ${value}g`}
                        >
                          <span className={isSelected ? 'font-bold' : 'text-ink-soft'}>{b.name}</span>
                          <span className="h-3 overflow-hidden rounded-r bg-oat-100">
                            <span
                              className={`block h-full rounded-r transition-all duration-500 ${baseColor[b.key].bg} ${
                                isSelected ? 'opacity-100' : 'opacity-30'
                              }`}
                              style={{ width: `${(value / SCALE_MAX) * 100}%` }}
                            />
                          </span>
                          <span className={`text-right tabular-nums ${isSelected ? 'font-bold' : 'text-ink-soft'}`}>
                            {value}g
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
