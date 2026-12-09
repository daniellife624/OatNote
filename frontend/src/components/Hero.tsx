import { useEffect, useState } from 'react'
import { brand, specs } from '../content'
import BoxPreview from './BoxPreview'

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setTaglineIndex((i) => (i + 1) % brand.taglines.length), 3200)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden px-5 pt-28 pb-20 sm:pt-36">
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-oat-200/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-32 size-80 rounded-full bg-protein/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm">
            個人化機能燕麥脆片訂閱制
          </p>
          <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-7xl">
            {brand.name}
            <span className="ml-3 align-middle text-2xl font-bold text-ink-soft sm:text-3xl">{brand.en}</span>
          </h1>
          <p className="mt-6 text-xl leading-relaxed font-medium sm:text-2xl">{brand.slogan}</p>
          <p key={taglineIndex} className="animate-pop mt-4 h-7 text-lg text-ink-soft">
            「{brand.taglines[taglineIndex]}」
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#note"
              className="rounded-full bg-ink px-6 py-3 font-bold text-oat-50 shadow-lg shadow-ink/20 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
            >
              30 秒配出我的一盒 →
            </a>
            <a
              href="#match"
              className="rounded-full border-2 border-ink px-6 py-3 font-bold transition hover:bg-ink hover:text-oat-50"
            >
              測測我的飲控類型
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3">
            {specs.map((s) => (
              <div key={s.value} className="rounded-2xl bg-white/70 p-3 shadow-sm sm:p-4">
                <dt className="text-xl font-black whitespace-nowrap sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-ink-soft sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <BoxPreview />
      </div>
    </section>
  )
}
