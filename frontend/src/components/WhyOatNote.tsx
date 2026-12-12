import { useState } from 'react'
import { marketInsights, marketSources, marketStats, painPoints } from '../content'
import { useCountUp } from '../hooks/useCountUp'
import { useInView } from '../hooks/useInView'
import { Illus, UiIcon } from './icons'
import { Reveal, Section } from './ui'

function PainCard({ p, index }: { p: (typeof painPoints)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <Reveal delay={index * 90} className="h-full [perspective:1000px]">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="relative block h-full min-h-60 w-full text-left transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}
      >
        <div className="absolute inset-0 flex flex-col rounded-3xl border-2 border-oat-200 bg-white p-6 [backface-visibility:hidden]">
          <span className="grid size-16 place-items-center rounded-2xl bg-brand-soft">
            <Illus name={p.icon} />
          </span>
          <h3 className="mt-4 text-lg font-black">{p.problem}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">「{p.quote}」</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-accent">
            翻過來看脆脆念怎麼解 <UiIcon name="flip" size={15} />
          </span>
        </div>
        <div className="absolute inset-0 flex flex-col rounded-3xl bg-brand p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-display text-sm font-semibold tracking-[0.2em] text-brand-soft">OATNOTE FIX</span>
          <p className="mt-3 text-lg leading-relaxed font-bold">{p.answer}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-brand-soft">
            <UiIcon name="restart" size={15} /> 翻回去
          </span>
        </div>
      </button>
    </Reveal>
  )
}

function Stat({ s, start, index }: { s: (typeof marketStats)[number]; start: boolean; index: number }) {
  const v = useCountUp(s.value, start, 1200 + index * 200)
  return (
    <div className="rounded-3xl bg-white/10 p-5">
      <p className="font-display text-4xl font-extrabold tabular-nums sm:text-5xl">
        {s.prefix}
        {v.toLocaleString('zh-TW', { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals })}
        <span className="text-2xl sm:text-3xl">{s.suffix}</span>
      </p>
      <p className="mt-2 text-sm font-bold">{s.label}</p>
      <p className="mt-1 text-xs text-oat-300">{s.note}</p>
    </div>
  )
}

export default function WhyOatNote() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Section
      id="why"
      eyebrow="WHY OATNOTE"
      title="燕麥脆片很好，只是沒人替你記住細節"
      intro="市售大袋穀片易受潮、高糖低蛋白、吃到最後容易膩。點卡片翻面，看看我們怎麼解："
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {painPoints.map((p, i) => (
          <PainCard key={p.problem} p={p} index={i} />
        ))}
      </div>

      <Reveal className="mt-16">
        <div ref={ref} className="grain overflow-hidden rounded-[2rem] bg-ink p-6 text-oat-50 sm:p-10">
          <p className="font-display text-sm font-semibold tracking-[0.25em] text-oat-300">WHY NOW</p>
          <h3 className="mt-2 text-2xl font-black sm:text-3xl">台灣千億市場裡，一個還沒被填滿的缺口</h3>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {marketStats.map((s, i) => (
              <Stat key={s.label} s={s} start={inView} index={i} />
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {marketInsights.map((m) => (
              <div key={m.title} className="border-l-2 border-accent pl-4">
                <p className="font-bold">{m.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-oat-200">{m.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-oat-300">{marketSources}</p>
        </div>
      </Reveal>
    </Section>
  )
}
