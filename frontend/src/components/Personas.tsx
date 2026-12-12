import { useState } from 'react'
import { bases, personas, toppingMap } from '../content'
import { baseColor, baseHex } from '../theme'
import { UiIcon } from './icons'
import { PairStickers, Reveal, Section } from './ui'

export default function Personas() {
  const [active, setActive] = useState(0)
  const p = personas[active]
  const base = bases.find((b) => b.key === p.base)!

  return (
    <Section
      id="who"
      eyebrow="WHO IT'S FOR"
      title="你是哪一種脆脆念的人？"
      intro="鎖定 19–44 歲忙碌上班族與飲控族群，用「便利機能早餐＋無負擔午後解饞」雙場景切入。"
      className="bg-white/50"
    >
      <Reveal>
        <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" role="tablist" aria-label="三大客群">
          {personas.map((x, i) => (
            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                active === i ? 'border-ink bg-white shadow-md' : 'border-transparent bg-white/60 hover:bg-white'
              }`}
            >
              <span className="grid size-6 place-items-center rounded-full text-xs text-white" style={{ background: baseHex[x.base] }}>
                {x.key}
              </span>
              {x.title}
            </button>
          ))}
        </div>

        <div key={active} className="animate-pop mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className={`rounded-[2rem] p-6 sm:p-8 ${baseColor[p.base].soft}`}>
            <p className="text-sm font-bold text-ink-soft">
              Persona {p.key}・{p.age}・{p.tag}
            </p>
            <h3 className="mt-1 text-2xl font-black sm:text-3xl">{p.title}</h3>
            <div className="relative mt-6 rounded-3xl bg-white p-5 shadow-sm">
              <span className="absolute -top-3 left-6 text-3xl leading-none text-accent">“</span>
              <p className="text-lg leading-relaxed font-bold">{p.quote}</p>
            </div>
            <dl className="mt-6 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-bold">基本輪廓</dt>
                <dd className="text-ink-soft">{p.profile}</dd>
              </div>
              <div>
                <dt className="font-bold">生活場景</dt>
                <dd className="text-ink-soft">{p.scene}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col rounded-[2rem] bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-bold text-ink-soft">推薦基底</p>
            <p className="mt-1 flex items-center gap-2 text-2xl font-black">
              <span className="size-4 rounded" style={{ background: baseHex[p.base] }} />
              {base.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{base.feature}</p>
            <p className="mt-6 text-sm font-bold">推薦主力組合</p>
            <ul className="mt-3 space-y-3">
              {p.combos.map((c) => (
                <li key={c.join()} className="flex items-center gap-3 rounded-2xl bg-oat-50 p-3">
                  <PairStickers pair={c} size={40} />
                  <span className="font-bold">
                    {toppingMap[c[0]].name} × {toppingMap[c[1]].name}
                  </span>
                </li>
              ))}
            </ul>
            <a href="#note" className="mt-auto pt-6 text-sm font-bold text-brand hover:underline">
              寫我的飲食筆記，配出專屬組合
              <UiIcon name="arrowRight" size={15} className="ml-1 -mt-0.5" />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
