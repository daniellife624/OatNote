import { useState, type CSSProperties, type MouseEvent } from 'react'
import { bases, flavors, flavorShortNames, type BaseKey } from '../content'
import { baseHex } from '../theme'

const allFlavors = flavors.flatMap((f) => f.items)

function shuffle<T>(list: T[]): T[] {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** 一盒 = 一種基底 × 4–5 種風味組合，共 20 包 */
function makeBox(base: BaseKey) {
  const comboCount = Math.random() < 0.5 ? 4 : 5
  return { base, rows: shuffle(allFlavors).slice(0, comboCount), id: Math.random() }
}

/** 把品牌色混進牛皮紙米色，做出霧面低彩度的袋子顏色 */
const tint = (hex: string, amount: number) => `color-mix(in oklab, ${hex} ${amount}%, #f1e4cf)`

// 每包微小的角度與高度差，看起來像真的站在盒子裡，而不是排整齊的磁磚
const ROTATE = [-1.6, 0.8, -0.4, 1.4, -1, 0.5]
const HEIGHT = [88, 92, 86, 90, 87, 91]

function Pouch({ hex, flavor, delay, index }: { hex: string; flavor: string; delay: number; index: number }) {
  const style: CSSProperties = {
    background: `linear-gradient(165deg, ${tint(hex, 34)} 0%, ${tint(hex, 60)} 100%)`,
    animationDelay: `${delay}ms`,
    height: HEIGHT[index % HEIGHT.length],
    rotate: `${ROTATE[index % ROTATE.length]}deg`,
  }
  return (
    <div
      title={flavor}
      style={style}
      className="group/pouch animate-drop relative -ml-3 flex-1 origin-bottom rounded-t-[7px] rounded-b-[12px] shadow-[-7px_2px_12px_-6px_rgba(58,46,40,0.5)] transition-[translate,rotate] duration-300 ease-out first:ml-0 hover:z-10 hover:-translate-y-4 hover:rotate-0!"
    >
      {/* 撕口 */}
      <span className="absolute top-3 -left-[3px] size-1.5 rounded-full bg-[#d9bc90]" />
      <span className="absolute top-3 -right-[3px] size-1.5 rounded-full bg-[#d9bc90]" />
      {/* 封口壓紋 */}
      <div
        className="absolute inset-x-0 top-0 h-2.5 rounded-t-[7px]"
        style={{
          background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 1.5px, transparent 1.5px 4px), ${tint(hex, 75)}`,
        }}
      />
      {/* 側邊光澤 */}
      <div className="absolute top-4 bottom-4 left-1.5 w-1 rounded-full bg-white/30" />
      {/* 標籤機貼紙 */}
      <div className="absolute inset-x-1.5 bottom-2 rounded-[4px] bg-[#fffaf2] px-1 py-1 text-center shadow-[0_1px_2px_rgba(58,46,40,0.2)]">
        <p className="text-[6px] leading-none tracking-[0.15em] text-ink-soft">OATNOTE</p>
        <p className="mt-0.5 truncate text-[9px] leading-tight font-bold text-ink">{flavorShortNames[flavor] ?? flavor}</p>
      </div>
      {/* hover 顯示完整口味 */}
      <div className="pointer-events-none absolute -top-9 left-1/2 z-20 w-max max-w-44 -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1 text-[11px] text-oat-50 opacity-0 transition group-hover/pouch:opacity-100">
        {flavor}
      </div>
    </div>
  )
}

export default function BoxPreview() {
  const [box, setBox] = useState(() => makeBox('protein'))
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const baseInfo = bases.find((b) => b.key === box.base)!
  const hex = baseHex[box.base]
  const packsPerRow = 20 / box.rows.length

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -6,
      y: ((e.clientX - r.left) / r.width - 0.5) * 8,
    })
  }

  return (
    <div className="mx-auto w-full max-w-md [perspective:1200px]">
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        className="rounded-[28px] bg-gradient-to-b from-[#ecd8b8] to-[#d9bc90] p-5 shadow-[0_40px_70px_-30px_rgba(58,46,40,0.55),inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-200 ease-out"
      >
        <div className="flex items-baseline justify-between px-1">
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] text-ink-soft">THIS MONTH'S BOX</p>
            <p className="mt-0.5 font-black">{baseInfo.name}</p>
          </div>
          <p className="text-xs font-medium text-ink-soft">
            20 包・{box.rows.length} 種組合
          </p>
        </div>

        {/* 盒內托盤 */}
        <div key={box.id} className="mt-4 space-y-2.5 rounded-2xl bg-[#c7a473]/45 p-3 pt-5 shadow-[inset_0_3px_8px_rgba(58,46,40,0.25)]">
          {box.rows.map((flavor, row) => (
            <div key={flavor} className="flex items-end">
              {Array.from({ length: packsPerRow }, (_, i) => (
                <Pouch key={i} index={row * 2 + i} hex={hex} flavor={flavor} delay={row * 90 + i * 45} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2" role="radiogroup" aria-label="切換基底">
          {bases.map((b) => (
            <button
              key={b.key}
              type="button"
              role="radio"
              aria-checked={box.base === b.key}
              aria-label={b.name}
              title={b.name}
              onClick={() => setBox(makeBox(b.key))}
              className={`size-7 rounded-full border-2 transition hover:scale-110 ${
                box.base === b.key ? 'border-ink' : 'border-transparent'
              }`}
              style={{ background: `linear-gradient(160deg, ${tint(baseHex[b.key], 40)}, ${tint(baseHex[b.key], 70)})` }}
            />
          ))}
          <span className="ml-1 text-sm text-ink-soft">{baseInfo.name}</span>
        </div>
        <button
          type="button"
          onClick={() => setBox(makeBox(box.base))}
          className="rounded-full bg-white/80 px-4 py-2 text-sm font-bold shadow-sm backdrop-blur transition hover:bg-white hover:shadow-md active:scale-95"
        >
          換一盒組合 ↻
        </button>
      </div>
    </div>
  )
}
