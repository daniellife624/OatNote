import { toppings } from '../content'
import { Sticker } from './ui'

/** 10 款風味貼紙無限輪播，滑過會暫停 */
export default function StickerMarquee() {
  const loop = [...toppings, ...toppings]
  return (
    <div className="group relative overflow-hidden border-y-2 border-dashed border-oat-300 bg-white/60 py-5" aria-hidden>
      <div className="animate-marquee flex w-max gap-10 group-hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <div key={i} className="flex shrink-0 items-center gap-3">
            <Sticker k={t.key} size={52} className="transition hover:scale-125 hover:rotate-6" />
            <span className="text-sm font-bold whitespace-nowrap text-ink-soft">{t.name}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-oat-50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-oat-50 to-transparent" />
    </div>
  )
}
