import { useState } from 'react'
import { brand, values, voice } from '../content'
import { Illus } from './icons'
import { Reveal, Section } from './ui'

export function About() {
  const [warm, setWarm] = useState(true)
  return (
    <Section id="about" eyebrow="OUR BRAND" title="替你碎碎念的好朋友" intro={brand.nameStory} className="bg-white/50">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="flex h-full flex-col items-center justify-center rounded-[2rem] bg-oat-50 p-8 text-center">
            <img src="/images/logo-full.webp" alt="脆脆念 OatNote 商標" width={320} height={299} loading="lazy" className="w-56 transition hover:rotate-2 sm:w-64" />
            <p className="mt-4 font-serif text-xl font-black text-brand-dark">脆得剛剛好，念得剛剛好。</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="space-y-4">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-accent">品牌使命</p>
              <p className="mt-2 leading-relaxed">{brand.mission}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-accent">品牌願景</p>
              <p className="mt-2 leading-relaxed">{brand.vision}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-accent">品牌定位</p>
              <p className="mt-2 leading-relaxed">{brand.positioning}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.en} delay={i * 80}>
            <div className="group h-full rounded-3xl border-2 border-oat-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft transition duration-300 group-hover:-rotate-6 group-hover:bg-white">
                <Illus name={v.icon} size={38} />
              </span>
              <p className="mt-3 text-lg font-black">{v.zh}</p>
              <p className="font-display text-xs font-semibold tracking-[0.15em] text-ink-soft">{v.en}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{v.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <div className="rounded-[2rem] bg-ink p-6 text-oat-50 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-semibold tracking-[0.25em] text-oat-300">TONE OF VOICE</p>
              <p className="mt-2 leading-relaxed">{voice.persona}</p>
            </div>
            <div className="flex rounded-full bg-white/10 p-1" role="tablist" aria-label="切換說法">
              {[
                [false, '冷冰冰版'],
                [true, '脆脆念版'],
              ].map(([k, label]) => (
                <button
                  key={String(k)}
                  type="button"
                  role="tab"
                  aria-selected={warm === k}
                  onClick={() => setWarm(k as boolean)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${warm === k ? 'bg-oat-50 text-ink' : 'text-oat-200'}`}
                >
                  {label as string}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {voice.rules.map((r) => (
              <li key={r.title} className="rounded-2xl bg-white/8 p-4">
                <p className="text-sm font-bold text-oat-300">{r.title}</p>
                <p key={String(warm)} className={`animate-pop mt-1 text-lg font-bold ${warm ? '' : 'text-oat-300 line-through decoration-accent'}`}>
                  {warm ? `「${r.warm}」` : `「${r.cold}」`}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-brand-dark px-5 py-12 text-oat-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-2xl font-black text-white">
            <img src="/images/logo-mark.webp" alt="" className="h-8 w-auto rounded bg-oat-50 p-1" />
            {brand.name} <span className="font-display text-base font-semibold text-oat-300">{brand.en}</span>
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-oat-200">{brand.slogan}</p>
        </div>
        <div className="text-sm text-oat-300 sm:text-right">
          <p>個人化機能燕麥脆片訂閱盒・台灣</p>
          <p className="mt-1">本網站產品資料、營養數值與配對規則為企劃示意。</p>
          <p className="mt-1">© {YEAR} OatNote</p>
        </div>
      </div>
    </footer>
  )
}
