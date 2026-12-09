import { useState } from 'react'
import { painPoints, personas } from '../content'
import { Reveal, Section } from './ui'

function FlipCard({ problem, quote, answer, index }: (typeof painPoints)[number] & { index: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <Reveal delay={index * 120}>
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        aria-pressed={flipped}
        className="group h-64 w-full perspective-[1000px]"
      >
        <div
          className={`relative size-full transition duration-500 transform-3d ${flipped ? 'rotate-y-180' : ''}`}
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-white p-6 text-left shadow-md backface-hidden group-hover:shadow-lg">
            <div>
              <p className="text-sm font-bold text-protein">痛點 0{index + 1}</p>
              <h3 className="mt-2 text-xl font-black">{problem}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">「{quote}」</p>
            </div>
            <p className="text-sm font-medium text-ink-soft">點一下看我們怎麼解 ↻</p>
          </div>
          <div className="absolute inset-0 flex rotate-y-180 flex-col justify-between rounded-3xl bg-ink p-6 text-left text-oat-50 shadow-md backface-hidden">
            <div>
              <p className="text-sm font-bold text-oat-300">脆脆念的解法</p>
              <p className="mt-3 text-xl leading-relaxed font-bold">{answer}</p>
            </div>
            <p className="text-sm text-oat-300">再點一下翻回來 ↻</p>
          </div>
        </div>
      </button>
    </Reveal>
  )
}

export default function WhyOatNote() {
  const [personaIndex, setPersonaIndex] = useState(0)
  const persona = personas[personaIndex]

  return (
    <Section
      id="why"
      eyebrow="WHY OATNOTE"
      title="市售燕麥脆片的三個老問題"
      intro="大袋穀片易受潮、高糖低蛋白、吃到最後容易膩。點開卡片，看看我們怎麼一次解決。"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {painPoints.map((p, i) => (
          <FlipCard key={p.problem} {...p} index={i} />
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="text-2xl font-black">你是哪一種人？</h3>
        <div className="mt-5 flex flex-wrap gap-2" role="tablist">
          {personas.map((p, i) => (
            <button
              key={p.tag}
              type="button"
              role="tab"
              aria-selected={i === personaIndex}
              onClick={() => setPersonaIndex(i)}
              className={`rounded-2xl px-5 py-3 text-left transition ${
                i === personaIndex ? 'bg-ink text-oat-50 shadow-lg' : 'bg-white hover:bg-oat-100'
              }`}
            >
              <span className="block text-xs font-bold opacity-70">{p.tag}</span>
              <span className="font-bold">{p.title}</span>
            </button>
          ))}
        </div>

        <div key={personaIndex} className="animate-pop mt-5 grid gap-5 rounded-3xl bg-white p-6 shadow-sm sm:p-8 md:grid-cols-2">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-bold text-ink-soft">基本輪廓</p>
              <p className="mt-1 leading-relaxed">{persona.profile}</p>
            </div>
            <div>
              <p className="text-sm font-bold text-ink-soft">生活場景</p>
              <p className="mt-1 leading-relaxed">{persona.scene}</p>
            </div>
          </div>
          <blockquote className="relative rounded-2xl bg-oat-100 p-6 text-lg leading-relaxed font-medium">
            <span className="absolute -top-4 left-4 text-6xl leading-none text-oat-300">“</span>
            {persona.quote}
          </blockquote>
        </div>
      </Reveal>
    </Section>
  )
}
