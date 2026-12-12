import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { stickerSrc, toppingMap, type BaseKey, type ToppingKey } from '../content'
import { useInView } from '../hooks/useInView'
import { baseHex, tint } from '../theme'

/** 捲到畫面中時淡入上移 */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/** 每個區塊共用的外框與標題 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = '',
  dark = false,
}: {
  id: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
  dark?: boolean
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className={`font-display text-sm font-semibold tracking-[0.25em] ${dark ? 'text-oat-300' : 'text-accent'}`}>
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-balance sm:text-[2.6rem] sm:leading-tight">{title}</h2>
          {intro && (
            <p className={`mt-4 max-w-3xl leading-relaxed ${dark ? 'text-oat-200' : 'text-ink-soft'}`}>{intro}</p>
          )}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

/** 可切換的膠囊按鈕 */
export function Chip({
  active,
  onClick,
  children,
  disabled = false,
  activeClass = 'bg-ink text-oat-50 border-ink',
  className = '',
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  disabled?: boolean
  activeClass?: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border-2 px-4 py-1.5 text-sm font-bold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 ${
        active ? activeClass : 'border-oat-200 bg-white text-ink hover:border-ink/40 hover:bg-oat-100'
      } ${className}`}
    >
      {children}
    </button>
  )
}

/** 主要按鈕 */
export function Button({
  children,
  onClick,
  href,
  variant = 'primary',
  disabled = false,
  className = '',
}: {
  children: ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'ghost' | 'light'
  disabled?: boolean
  className?: string
}) {
  const styles = {
    primary: 'bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark hover:-translate-y-0.5',
    ghost: 'border-2 border-ink/80 text-ink hover:bg-ink hover:text-oat-50',
    light: 'bg-oat-50 text-ink shadow-lg hover:-translate-y-0.5 hover:bg-white',
  }[variant]
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition active:translate-y-0 active:scale-95 disabled:pointer-events-none disabled:opacity-35 ${styles} ${className}`
  if (href)
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  )
}

/** 配料的插畫貼紙 */
export function Sticker({
  k,
  size = 56,
  className = '',
  style,
}: {
  k: ToppingKey
  size?: number
  className?: string
  style?: CSSProperties
}) {
  return (
    <img
      src={stickerSrc(k)}
      alt={toppingMap[k].name}
      width={size}
      height={size}
      loading="lazy"
      draggable={false}
      style={{ width: size, height: size, ...style }}
      className={`object-contain drop-shadow-[0_3px_4px_rgba(31,58,49,0.25)] select-none ${className}`}
    />
  )
}

/** 兩張貼紙疊在一起，代表一組「1 基底 × 2 配料」 */
export function PairStickers({ pair, size = 44 }: { pair: [ToppingKey, ToppingKey]; size?: number }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size * 1.6, height: size }}>
      <Sticker k={pair[0]} size={size} className="absolute left-0 -rotate-6" />
      <Sticker k={pair[1]} size={size} className="absolute right-0 rotate-6" />
    </span>
  )
}

const ROTATE = [-1.6, 0.8, -0.4, 1.4, -1, 0.5]

/** 一包 40g 隨手包（CSS 畫的公版防潮袋） */
export function Pouch({
  base,
  label,
  index = 0,
  mystery = false,
  delay = 0,
  className = '',
  height = 64,
}: {
  base: BaseKey
  label?: string
  index?: number
  mystery?: boolean
  delay?: number
  className?: string
  height?: number
}) {
  const hex = baseHex[base]
  const mini = height < 48

  // 小尺寸：同一款袋子的縮小版（封口壓紋、側邊光澤、白標籤），外加一圈細描邊維持對比
  if (mini)
    return (
      <div
        style={{
          background: `linear-gradient(165deg, ${tint(hex, 46)} 0%, ${tint(hex, 76)} 100%)`,
          boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${hex} 55%, transparent), -2px 2px 5px -3px rgba(31,58,49,0.45)`,
          animationDelay: `${delay}ms`,
          rotate: `${ROTATE[index % ROTATE.length] * 0.6}deg`,
          height,
        }}
        className={`animate-drop relative origin-bottom rounded-t-[3px] rounded-b-[6px] ${className}`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[4px] rounded-t-[3px]"
          style={{
            background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0 1px, transparent 1px 2.5px), ${tint(hex, 90)}`,
          }}
        />
        <div className="absolute top-[7px] bottom-[42%] left-[2.5px] w-[1.5px] rounded-full bg-white/45" />
        <div className="absolute inset-x-[3px] bottom-[3px] flex h-[36%] flex-col items-center justify-center gap-[2px] rounded-[2px] bg-[#fffaf2] shadow-[0_1px_1px_rgba(31,58,49,0.18)]">
          {mystery ? (
            <span className="text-[9px] leading-none font-black text-accent">?</span>
          ) : (
            <>
              <span className="block h-[1.5px] w-[62%] rounded-full" style={{ background: hex, opacity: 0.55 }} />
              <span className="block h-[1.5px] w-[40%] rounded-full bg-ink/25" />
            </>
          )}
        </div>
      </div>
    )

  return (
    <div
      style={{
        background: `linear-gradient(165deg, ${tint(hex, 38)} 0%, ${tint(hex, 68)} 100%)`,
        animationDelay: `${delay}ms`,
        rotate: `${ROTATE[index % ROTATE.length]}deg`,
        height,
      }}
      className={`animate-drop relative origin-bottom rounded-t-[6px] rounded-b-[10px] shadow-[-5px_2px_10px_-6px_rgba(31,58,49,0.5)] ${className}`}
    >
      <div
        className="absolute inset-x-0 top-0 h-2 rounded-t-[6px]"
        style={{
          background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.3) 0 1.5px, transparent 1.5px 4px), ${tint(hex, 80)}`,
        }}
      />
      <div className="absolute top-3 bottom-3 left-1 w-0.5 rounded-full bg-white/35" />
      <div className="absolute inset-x-1.5 bottom-2 grid min-h-5 place-items-center rounded-[4px] bg-[#fffaf2] px-1 py-1 text-center shadow-[0_1px_2px_rgba(31,58,49,0.2)]">
        {height >= 100 && <span className="text-[7px] leading-none tracking-[0.15em] text-ink-soft">OATNOTE</span>}
        <span className={`truncate leading-tight font-bold text-ink ${height >= 100 ? 'text-xs' : 'text-[8px]'}`}>
          {mystery ? '？' : label}
        </span>
      </div>
    </div>
  )
}

/** 固定的偽隨機數（0–1），讓每次 render 的彩帶位置一致 */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/** 一次性的彩帶爆開效果 */
export function Confetti({ count = 36 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: `${(rand(i, 1) - 0.5) * 520}px`,
        y: `${-80 - rand(i, 2) * 260}px`,
        rot: `${rand(i, 3) * 720 - 360}deg`,
        color: ['#1b8a63', '#cc951f', '#a94a2b', '#c0603a', '#20664f', '#e6b8a2'][i % 6],
        delay: rand(i, 4) * 120,
        w: 6 + rand(i, 5) * 6,
      })),
    [count],
  )
  return (
    <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-30">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="animate-confetti absolute block rounded-[2px]"
          style={
            {
              width: p.w,
              height: p.w * 0.45,
              background: p.color,
              animationDelay: `${p.delay}ms`,
              '--x': p.x,
              '--y': p.y,
              '--rot': p.rot,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

/** 帶顏色方塊的基底標籤（顏色一定配文字） */
export function BaseTag({ base, name }: { base: BaseKey; name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold shadow-sm">
      <span className="size-2.5 rounded-sm" style={{ background: baseHex[base] }} />
      {name}
    </span>
  )
}
