import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { UiIcon, type UiName } from './icons'
import { Reveal } from './ui'

/*
 * 頁面最上方的 RWD 展示：筆電、平板、手機三台裝置排成一列，
 * 每台裡面是用 iframe 以「裝置的真實寬度」載入我們自己的首頁（/?embed=1，不會再出現這一列），
 * 再整個縮小放進螢幕，所以看到的就是那個尺寸下真正的版面。
 * 尺寸用公分計：三台照真實比例排，容器寬度決定「1 公分 = 幾 px」。
 * 螢幕高度刻意比真機矮一點（vh），讓整列扁一點，但內容的縮放比例不變。
 */

type Device = {
  key: UiName
  label: string
  /** iframe 的 CSS 視窗大小：寬度決定版面，高度決定看到多少 */
  vw: number
  vh: number
  /** 螢幕寬度（公分） */
  screenCm: number
  /** 黑色玻璃邊框厚度（公分）：上右下左 */
  bezel: [number, number, number, number]
  /** 外圈鋁框圓角（公分） */
  radius: number
  /** 整台裝置佔的寬度（公分），筆電含底座 */
  footprint: number
}

const DEVICES: Device[] = [
  { key: 'laptop', label: '筆電', vw: 1440, vh: 810, screenCm: 30, bezel: [0.55, 0.4, 0.55, 0.4], radius: 0.75, footprint: 34.5 },
  { key: 'tablet', label: '平板', vw: 768, vh: 880, screenCm: 15.2, bezel: [0.5, 0.5, 0.5, 0.5], radius: 1.1, footprint: 16.2 },
  { key: 'phone', label: '手機', vw: 390, vh: 780, screenCm: 6.6, bezel: [0.22, 0.22, 0.22, 0.22], radius: 0.95, footprint: 7.1 },
]
const GAP_CM = 2.4
const RIM_CM = 0.09 // 外圈鋁框
const TOTAL_CM = DEVICES.reduce((s, d) => s + d.footprint, 0) + GAP_CM * (DEVICES.length - 1)

function Screen({ device, unit, interactive }: { device: Device; unit: number; interactive: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const w = device.screenCm * unit
  const scale = w / device.vw
  return (
    <div className="relative overflow-hidden bg-oat-50" style={{ width: w, height: device.vh * scale }}>
      <iframe
        src="/?embed=1"
        title={`${device.label}（${device.vw}px）版面預覽`}
        width={device.vw}
        height={device.vh}
        onLoad={() => setLoaded(true)}
        tabIndex={interactive ? 0 : -1}
        className={`absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${interactive ? '' : 'pointer-events-none'}`}
        style={{ width: device.vw, height: device.vh, transform: `scale(${scale})` }}
      />
      {!loaded && <div className="absolute inset-0 animate-pulse bg-oat-100" />}
      {/* 玻璃反光 */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0)_30%)]" />
    </div>
  )
}

/** 外圈霧面鋁框 + 內圈細黑玻璃邊框 */
function Frame({ device, unit, children, sensor }: { device: Device; unit: number; children: ReactNode; sensor?: ReactNode }) {
  const rim = Math.max(RIM_CM * unit, 1.5)
  const [t, r, b, l] = device.bezel.map((x) => x * unit)
  const outer = device.radius * unit
  return (
    <div
      className="bg-[linear-gradient(150deg,#f3f1ec_0%,#d6d2ca_45%,#ebe8e2_100%)] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_28px_50px_-30px_rgba(31,58,49,0.45),0_8px_18px_-12px_rgba(31,58,49,0.25)]"
      style={{ padding: rim, borderRadius: outer }}
    >
      <div className="relative bg-[#161a19]" style={{ padding: `${t}px ${r}px ${b}px ${l}px`, borderRadius: outer - rim }}>
        <div className="overflow-hidden" style={{ borderRadius: Math.max(outer - rim - t, 2) }}>
          {children}
        </div>
        {sensor}
      </div>
    </div>
  )
}

export default function DeviceShowcase() {
  const rowRef = useRef<HTMLDivElement>(null)
  const [unit, setUnit] = useState(0)
  // 觸控裝置上不讓 iframe 吃掉捲動手勢，避免整頁捲不動
  const finePointer = useMediaQuery('(pointer: fine)')

  useEffect(() => {
    const el = rowRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setUnit(entry.contentRect.width / TOTAL_CM))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const [laptop, tablet, phone] = DEVICES
  const interactive = finePointer && unit > 12
  const dot = (top: number, size: number, color = '#2b3230') => (
    <span
      className="absolute left-1/2 -translate-x-1/2 rounded-full"
      style={{ top, width: size, height: size, background: color }}
    />
  )

  return (
    <section id="devices" className="relative overflow-hidden px-5 pt-20 pb-4 sm:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[75%] bg-gradient-to-b from-brand-soft/70 to-transparent" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-display text-sm font-semibold tracking-[0.25em] text-accent">ONE EXPERIENCE, THREE SCREENS</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-balance sm:text-4xl">同一份筆記，在哪都打得開</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-balance text-ink-soft sm:text-base">
            手機寫筆記、平板比方案、筆電完成訂閱——同一套配對服務，在每種裝置都完整可用。
          </p>
        </Reveal>

        <div ref={rowRef} className="mt-8 sm:mt-10">
          {unit > 0 && (
            <div className="flex items-end justify-between">
              {/* 筆電：上蓋 + 鋁製底座 */}
              <figure className="group flex flex-col items-center" style={{ width: laptop.footprint * unit }}>
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <Frame device={laptop} unit={unit} sensor={dot(laptop.bezel[0] * unit * 0.3, 0.16 * unit)}>
                    <Screen device={laptop} unit={unit} interactive={interactive} />
                  </Frame>
                </div>
                <div
                  className="relative bg-[linear-gradient(180deg,#f1efea_0%,#dcd8d0_55%,#b9b4aa_100%)] shadow-[0_18px_22px_-16px_rgba(31,58,49,0.55)]"
                  style={{
                    width: laptop.footprint * unit,
                    height: Math.max(0.48 * unit, 5),
                    borderRadius: `${0.08 * unit}px ${0.08 * unit}px ${0.5 * unit}px ${0.5 * unit}px`,
                  }}
                >
                  <span
                    className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-[4px] bg-[#c8c3b9]"
                    style={{ width: 3.6 * unit, height: Math.max(0.18 * unit, 2) }}
                  />
                </div>
              </figure>

              {/* 平板 */}
              <figure className="group flex flex-col items-center" style={{ width: tablet.footprint * unit }}>
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <Frame device={tablet} unit={unit} sensor={dot(tablet.bezel[0] * unit * 0.36, 0.15 * unit)}>
                    <Screen device={tablet} unit={unit} interactive={interactive} />
                  </Frame>
                </div>
              </figure>

              {/* 手機：動態島 */}
              <figure className="group flex flex-col items-center" style={{ width: phone.footprint * unit }}>
                <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
                  <Frame
                    device={phone}
                    unit={unit}
                    sensor={
                      <span
                        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#0d0f0e]"
                        style={{ top: phone.bezel[0] * unit + 0.2 * unit, width: 1.75 * unit, height: 0.48 * unit }}
                      />
                    }
                  >
                    <Screen device={phone} unit={unit} interactive={interactive} />
                  </Frame>
                </div>
              </figure>
            </div>
          )}

          {/* 地面的柔和陰影，讓三台像放在同一張桌上 */}
          {unit > 0 && (
            <div
              className="mx-auto -mt-1 h-3 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(31,58,49,0.16),transparent_70%)]"
              aria-hidden
            />
          )}

          {unit > 0 && (
            <div className="mt-2 flex justify-between">
              {DEVICES.map((d) => (
                <p
                  key={d.key}
                  className="flex flex-col items-center justify-center gap-1 text-center text-xs font-bold whitespace-nowrap text-ink-soft sm:flex-row sm:gap-1.5 sm:text-sm"
                  style={{ width: d.footprint * unit }}
                >
                  <UiIcon name={d.key} size={16} className="text-brand" />
                  {d.label}
                  <span className="hidden font-display font-semibold text-ink-soft/70 sm:inline">{d.vw}px</span>
                </p>
              ))}
            </div>
          )}
        </div>

        {interactive && (
          <p className="mt-4 text-center text-xs text-ink-soft/80">每台裝置裡都是真實網站，可以直接捲動、點選。</p>
        )}
      </div>
    </section>
  )
}
