import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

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
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-bold tracking-[0.2em] text-ink-soft">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{intro}</p>}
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
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
  disabled?: boolean
  activeClass?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 ${
        active ? activeClass : 'border-oat-300 bg-white text-ink hover:border-ink hover:bg-oat-100'
      }`}
    >
      {children}
    </button>
  )
}
