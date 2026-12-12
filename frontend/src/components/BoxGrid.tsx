import { toppingMap, type BaseKey, type ToppingKey } from '../content'
import { Illus } from './icons'
import { PairStickers, Pouch } from './ui'

export interface BoxRow {
  base: BaseKey
  toppings: [ToppingKey, ToppingKey]
  packs: number
  mystery?: boolean
  tag?: { text: string; className: string }
  reason?: string
  onClick?: () => void
  selected?: boolean
}

/** 一盒 20 包：每一組是一排，袋子數量就是包數 */
export default function BoxGrid({ rows, animateKey }: { rows: BoxRow[]; animateKey?: string }) {
  const starts = rows.map((_, i) => rows.slice(0, i).reduce((sum, r) => sum + r.packs, 0))
  return (
    <ol className="space-y-2.5">
      {rows.map((r, i) => {
        const Tag = r.onClick ? 'button' : 'div'
        return (
          <li key={`${animateKey}-${i}`}>
            <Tag
              {...(r.onClick ? { type: 'button' as const, onClick: r.onClick, 'aria-pressed': r.selected } : {})}
              className={`flex w-full flex-col gap-3 rounded-2xl bg-white p-3 text-left transition sm:flex-row sm:items-center ${
                r.onClick ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-md' : ''
              } ${r.selected ? 'ring-2 ring-accent' : ''}`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-oat-50">
                  {i + 1}
                </span>
                {r.mystery ? (
                  <span className="grid h-11 w-[70px] shrink-0 place-items-center rounded-xl bg-accent/10">
                    <Illus name="gift" size={32} className="text-accent" />
                  </span>
                ) : (
                  <PairStickers pair={r.toppings} size={44} />
                )}
                <div className="min-w-0">
                  <p className="font-bold">
                    {r.mystery ? '脆脆念私心隱藏版' : `${toppingMap[r.toppings[0]].name} × ${toppingMap[r.toppings[1]].name}`}
                    {r.tag && (
                      <span className={`ml-2 inline-block rounded-full px-2 py-0.5 align-middle text-[11px] font-bold ${r.tag.className}`}>
                        {r.tag.text}
                      </span>
                    )}
                  </p>
                  {r.reason && <p className="text-xs leading-relaxed text-ink-soft">{r.mystery ? '已避開你的忌口清單，開箱揭曉！' : r.reason}</p>}
                </div>
              </div>
              <div className="flex shrink-0 items-end gap-1 sm:justify-end">
                <div className="flex flex-wrap items-end gap-[3px]" style={{ maxWidth: 10 * 22 }}>
                  {Array.from({ length: r.packs }, (_, k) => (
                    <Pouch
                      key={k}
                      base={r.base}
                      index={starts[i] + k}
                      delay={(starts[i] + k) * 35}
                      mystery={r.mystery}
                      height={34}
                      className="w-[19px]"
                    />
                  ))}
                </div>
                <span className="ml-2 w-10 text-right text-sm font-black tabular-nums">{r.packs} 包</span>
              </div>
            </Tag>
          </li>
        )
      })}
    </ol>
  )
}
