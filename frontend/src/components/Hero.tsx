import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { brand, heroStats, toppingMap, type ToppingKey } from '../content'
import { Button, Sticker } from './ui'
import { UiIcon } from './icons'

// 環繞產品照的貼紙：位置（%）、角度、視差強度
const floating: { k: ToppingKey; x: string; y: string; r: number; depth: number; size: number }[] = [
  { k: 'strawberry', x: '-4%', y: '-8%', r: -12, depth: 18, size: 86 },
  { k: 'red_oolong', x: '82%', y: '-10%', r: 10, depth: 26, size: 80 },
  { k: 'edamame', x: '-8%', y: '70%', r: 8, depth: 22, size: 92 },
  { k: 'cocoa', x: '86%', y: '64%', r: -8, depth: 14, size: 76 },
]

export default function Hero({ first = true }: { first?: boolean }) {
  const [taglineIndex, setTaglineIndex] = useState(0)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [poked, setPoked] = useState<ToppingKey | null>(null)

  useEffect(() => {
    const timer = setInterval(() => setTaglineIndex((i) => (i + 1) % brand.taglines.length), 3200)
    return () => clearInterval(timer)
  }, [])

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  return (
    <section id="top" className={`relative scroll-mt-16 overflow-hidden px-5 pb-16 sm:pb-24 ${first ? 'pt-24 sm:pt-32' : 'pt-10 sm:pt-16'}`}>
      <div className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-soft blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-40 size-96 rounded-full bg-oat-200/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <p className="animate-pop inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold shadow-sm">
            <span className="size-2 animate-pulse rounded-full bg-accent" />
            個人化機能燕麥脆片訂閱盒
          </p>
          <h1 className="mt-6 font-serif text-5xl font-black tracking-tight text-brand-dark sm:text-7xl">
            {brand.name}
            <span className="ml-3 align-middle font-display text-2xl font-semibold text-ink-soft sm:text-4xl">
              {brand.en}
            </span>
          </h1>
          <p className="mt-6 text-xl leading-relaxed font-bold text-balance sm:text-2xl">
            每個月，替你<span className="relative whitespace-nowrap">
              <span className="relative z-10">惦記所有飲控細節</span>
              <span className="absolute inset-x-0 bottom-0.5 -z-0 h-3 rounded bg-fiber/35" />
            </span>
            ，配出一盒剛剛好的燕麥脆片。
          </p>
          <p key={taglineIndex} className="animate-pop mt-4 h-7 text-lg font-medium text-ink-soft">
            「{brand.taglines[taglineIndex]}」
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#note">
              <UiIcon name="pen" size={17} />
              30 秒配出我的一盒
            </Button>
            <Button href="#flavors" variant="ghost">
              逛逛 10 款風味
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((s, i) => (
              <div
                key={s.label}
                className="animate-pop rounded-2xl bg-white/80 p-3 shadow-sm backdrop-blur"
                style={{ animationDelay: `${300 + i * 90}ms` }}
              >
                <dt className="font-display text-2xl font-extrabold whitespace-nowrap text-brand-dark sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-ink-soft">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="relative mx-auto w-full max-w-lg px-6 py-8 sm:px-10"
          onMouseMove={onMove}
          onMouseLeave={() => setMouse({ x: 0, y: 0 })}
        >
          <div
            className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgba(31,58,49,0.55)] ring-8 ring-white transition-transform duration-300 ease-out"
            style={{ transform: `rotate(${-2 + mouse.x * 3}deg) translate(${mouse.x * -8}px, ${mouse.y * -8}px)` }}
          >
            <img
              src="/images/product.webp"
              alt="脆脆念高蛋白控醣脆隨手包與兩碗燕麥脆片"
              width={1600}
              height={900}
              className="aspect-[4/3] w-full object-cover object-[62%_50%]"
            />
            <div className="absolute bottom-3 left-3 rounded-xl bg-white/90 px-3 py-2 text-xs font-bold shadow backdrop-blur">
              40g 隨手包・大湖草莓 × 杏仁脆片
            </div>
          </div>

          {floating.map((f) => (
            <button
              key={f.k}
              type="button"
              aria-label={`戳一下${toppingMap[f.k].name}貼紙`}
              onClick={() => setPoked(f.k)}
              onAnimationEnd={() => setPoked(null)}
              className="absolute cursor-pointer transition-transform duration-300 ease-out"
              style={{
                left: f.x,
                top: f.y,
                transform: `translate(${mouse.x * f.depth}px, ${mouse.y * f.depth}px)`,
              }}
            >
              <span className="animate-float block" style={{ '--r': `${f.r}deg`, animationDelay: `${f.depth * 40}ms` } as CSSProperties}>
                <Sticker
                  k={f.k}
                  size={f.size}
                  className={`max-sm:size-16! ${poked === f.k ? 'animate-wiggle' : ''}`}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
