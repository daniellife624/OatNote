import { useEffect, useState } from 'react'
import { launch } from '../content'
import { UiIcon } from './icons'
import { Reveal, Section } from './ui'

function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    parts: [
      { label: '天', value: Math.floor(diff / 86_400_000) },
      { label: '時', value: Math.floor(diff / 3_600_000) % 24 },
      { label: '分', value: Math.floor(diff / 60_000) % 60 },
      { label: '秒', value: Math.floor(diff / 1000) % 60 },
    ],
  }
}

export default function Launch() {
  const [phase, setPhase] = useState(1)
  const [copied, setCopied] = useState(false)
  const { done, parts } = useCountdown(launch.eventStart)
  const e = launch.event

  async function copy() {
    try {
      await navigator.clipboard.writeText(e.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // 瀏覽器不給複製也沒關係，代碼本來就顯示在畫面上
    }
  }

  return (
    <Section
      id="launch"
      eyebrow="GO-TO-MARKET"
      title="全台線上集客 × 台北快閃引爆"
      intro="上市前 4 週用互動測驗累積種子名單，接著在信義區辦兩天快閃筆記站，再用 LINE 官方帳號在下午茶前哨把試吃變成訂閱。"
    >
      <Reveal>
        <ol className="grid gap-3 md:grid-cols-3">
          {launch.phases.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                onClick={() => setPhase(i)}
                aria-pressed={phase === i}
                className={`h-full w-full rounded-3xl p-5 text-left transition ${
                  phase === i ? 'bg-ink text-oat-50 shadow-xl' : 'bg-white hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <span className={`font-display text-sm font-semibold ${phase === i ? 'text-fiber' : 'text-accent'}`}>
                  階段 {i + 1}・{p.when}
                </span>
                <p className="mt-1 text-xl font-black">{p.title}</p>
                <p className={`mt-0.5 flex items-center gap-1 text-sm font-bold ${phase === i ? 'text-oat-300' : 'text-ink-soft'}`}>
                  <UiIcon name="pin" size={14} />
                  {p.where}
                </p>
                <p className={`mt-3 text-sm leading-relaxed ${phase === i ? 'text-oat-200' : 'text-ink-soft'}`}>{p.desc}</p>
              </button>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-8">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="grain rounded-[2rem] bg-brand p-6 text-white sm:p-8">
            <p className="font-display text-sm font-semibold tracking-[0.25em] text-brand-soft">POP-UP STORE</p>
            <h3 className="mt-1 font-serif text-3xl font-black">{e.name}</h3>
            <p className="mt-3 font-bold">{e.dates}</p>
            <p className="text-sm text-brand-soft">{e.hours.join('｜')}</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-brand-soft">
              <UiIcon name="pin" size={14} />
              {e.place}
            </p>

            <div className="mt-6 grid grid-cols-4 gap-2" aria-live="off">
              {parts.map((p) => (
                <div key={p.label} className="rounded-2xl bg-white/12 p-3 text-center">
                  <span className="block font-display text-3xl font-extrabold tabular-nums sm:text-4xl">
                    {String(p.value).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-brand-soft">{p.label}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-brand-soft">{done ? '快閃筆記站開跑囉！' : '距離快閃筆記站開幕'}</p>

            <ol className="mt-6 space-y-3">
              {e.steps.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-oat-50 text-sm font-black text-brand">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold">{s.title}</p>
                    <p className="text-sm text-brand-soft">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-1 flex-col rounded-[2rem] border-2 border-dashed border-accent bg-white p-6 text-center sm:p-8">
              <p className="text-sm font-bold text-ink-soft">快閃限定折扣碼</p>
              <button
                type="button"
                onClick={copy}
                className="group mt-2 inline-flex items-center gap-2 rounded-2xl bg-accent/10 px-5 py-3 font-display text-3xl font-extrabold tracking-wider text-accent transition hover:bg-accent hover:text-white active:scale-95"
              >
                {e.code}
                <span className="inline-flex items-center gap-1 text-sm font-bold">
                  {copied && <UiIcon name="check" size={14} strokeWidth={2.6} />}
                  {copied ? '已複製' : '複製'}
                </span>
              </button>
              <p className="mt-2 text-xs text-ink-soft">{e.codeNote}</p>

              <div className="my-6 border-t-2 border-dashed border-oat-200" />

              <div className="text-left">
                <p className="text-sm font-bold text-ink-soft">{e.offer.spec}</p>
                <p className="mt-0.5 text-xl font-black">{e.offer.plan}</p>
                <p className="mt-2 flex items-end gap-2">
                  <span className="font-display text-4xl font-extrabold text-brand-dark">${e.offer.deal}</span>
                  <span className="pb-1 text-ink-soft line-through">${e.offer.price}</span>
                  <span className="mb-1.5 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
                    平均每包 ${Math.round(e.offer.deal / 14)}
                  </span>
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {e.offer.perks.map((perk) => (
                    <li key={perk} className="flex gap-2">
                      <UiIcon name="check" size={16} strokeWidth={2.6} className="mt-0.5 text-brand" />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
