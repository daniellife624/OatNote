import { useState } from 'react'
import { bases, flow, packaging } from '../content'
import { baseColor } from '../theme'
import { Reveal, Section } from './ui'

function BagsVisual() {
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-4">
      {bases.map((b, i) => (
        <div
          key={b.key}
          className={`animate-float relative aspect-[2/3] max-w-24 min-w-0 flex-1 rounded-t-lg rounded-b-2xl ${baseColor[b.key].bg} shadow-lg`}
          style={{ animationDelay: `${i * 0.3}s` }}
          title={b.name}
        >
          <div className="absolute inset-x-3 top-2 h-1 rounded bg-white/40" />
          <div className="absolute inset-x-2 top-10 rounded bg-white p-1.5 font-mono text-[9px] leading-tight text-ink">
            <p className="font-bold">{b.name}</p>
            <p>＋ 2 配料</p>
            <p>40g</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function BoxVisual() {
  const stickers = ['🍵', '🍓', '☕', '🥜', '✨', '📒']
  return (
    <div className="relative mx-auto h-44 w-64">
      <div className="absolute inset-x-0 bottom-0 h-28 rounded-2xl border-4 border-ink bg-oat-200" />
      <div className="absolute inset-x-4 bottom-20 h-32 -rotate-6 rounded-xl border-2 border-ink bg-white p-3 shadow-lg">
        <p className="text-xs font-black">本月開箱圖鑑</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {stickers.map((s, i) => (
            <span key={s} className="animate-pop grid aspect-square place-items-center rounded-lg bg-oat-100 text-xl" style={{ animationDelay: `${i * 80}ms` }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function BoxSection() {
  const [step, setStep] = useState(0)
  const [layer, setLayer] = useState(0)
  const pack = packaging[layer]

  return (
    <Section id="box" eyebrow="SUBSCRIPTION & UNBOXING" title="從訂閱到開箱" className="bg-white/60">
      {/* 訂閱流程 */}
      <ol className="grid gap-4 md:grid-cols-3">
        {flow.map((f, i) => (
          <li key={f.title}>
            <Reveal delay={i * 120} className="h-full">
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-pressed={step === i}
                className={`relative h-full w-full rounded-3xl p-6 text-left transition ${
                  step === i ? 'bg-ink text-oat-50 shadow-xl md:-translate-y-2' : 'bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <span className={`text-sm font-bold ${step === i ? 'text-oat-300' : 'text-ink-soft'}`}>STEP {i + 1}</span>
                <p className="mt-1 text-3xl font-black">{f.time}</p>
                <h3 className="mt-1 text-lg font-bold">{f.title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${step === i ? 'text-oat-100' : 'text-ink-soft'}`}>{f.desc}</p>
                {i < flow.length - 1 && (
                  <span className="absolute top-1/2 -right-4 z-10 hidden -translate-y-1/2 text-2xl md:block" aria-hidden>
                    →
                  </span>
                )}
              </button>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* 雙層包裝 */}
      <Reveal className="mt-16">
        <h3 className="text-2xl font-black">雙層包裝：省在日常，花在開箱</h3>
        <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
          在「高度個人化體驗」與「食品量產成本」之間取得平衡：單包標準化機能識別 ＋ 盒裝高情感開箱體驗。
        </p>
        <div className="mt-6 flex gap-2" role="tablist">
          {packaging.map((p, i) => (
            <button
              key={p.layer}
              type="button"
              role="tab"
              aria-selected={layer === i}
              onClick={() => setLayer(i)}
              className={`rounded-2xl px-5 py-3 text-left transition ${
                layer === i ? 'bg-ink text-oat-50 shadow-lg' : 'bg-white hover:bg-oat-100'
              }`}
            >
              <span className="block font-bold">{p.layer}</span>
              <span className="text-xs opacity-70">{p.sub}</span>
            </button>
          ))}
        </div>

        <div key={layer} className="animate-pop mt-5 grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-ink-soft">載體與形式</p>
            <p className="mt-1 text-xl font-black">{pack.carrier}</p>
            <p className="mt-4 leading-relaxed">{pack.desc}</p>
            <p className="mt-4 rounded-2xl bg-oat-100 p-4 text-sm font-bold">🎯 {pack.purpose}</p>
          </div>
          {layer === 0 ? <BagsVisual /> : <BoxVisual />}
        </div>
      </Reveal>
    </Section>
  )
}
