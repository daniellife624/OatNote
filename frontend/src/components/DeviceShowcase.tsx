import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { UiIcon, type UiName } from './icons'
import { Reveal } from './ui'

/*
 * 頁面最上方的 RWD 展示：筆電、平板、手機三台裝置排成一列，
 * 每台裡面是用 iframe 以「裝置的真實寬度」載入我們自己的首頁（/?embed=1，不會再出現這一列），
 * 再整個縮小放進螢幕，所以看到的就是那個尺寸下真正的版面。
 * 尺寸用公分計：三台照真實比例排，容器寬度決定「1 公分 = 幾 px」。
 */

type Device = {
  key: UiName
  label: string
  /** 裝置的 CSS 視窗大小 */
  vw: number
  vh: number
  /** 螢幕實際寬度（公分） */
  screenCm: number
  /** 邊框厚度（公分）：上右下左 */
  bezel: [number, number, number, number]
  radius: number
  /** 整台裝置佔的寬度（公分），筆電含底座 */
  footprint: number
}

const DEVICES: Device[] = [
  { key: 'laptop', label: '筆電', vw: 1440, vh: 900, screenCm: 30, bezel: [0.9, 0.7, 0.9, 0.7], radius: 0.9, footprint: 35 },
  { key: 'tablet', label: '平板', vw: 768, vh: 1024, screenCm: 16.4, bezel: [0.9, 0.9, 0.9, 0.9], radius: 1.4, footprint: 18.2 },
  { key: 'phone', label: '手機', vw: 390, vh: 844, screenCm: 6.6, bezel: [0.38, 0.38, 0.38, 0.38], radius: 1.15, footprint: 7.4 },
]
const GAP_CM = 2.6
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
    </div>
  )
}

/** 深色外框（平板、手機、筆電上蓋共用） */
function Bezel({ device, unit, children, notch }: { device: Device; unit: number; children: ReactNode; notch?: ReactNode }) {
  const [t, r, b, l] = device.bezel.map((x) => x * unit)
  return (
    <div
      className="relative bg-gradient-to-b from-[#2b3430] to-[#1a201d] shadow-[0_30px_60px_-28px_rgba(31,58,49,0.7),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
      style={{ padding: `${t}px ${r}px ${b}px ${l}px`, borderRadius: device.radius * unit }}
    >
      <div className="overflow-hidden" style={{ borderRadius: Math.max(device.radius * unit - t, 2) }}>
        {children}
      </div>
      {notch}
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

  return (
    <section id="devices" className="relative overflow-hidden px-5 pt-24 pb-6 sm:pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-brand-soft/70 to-transparent" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-display text-sm font-semibold tracking-[0.25em] text-accent">RESPONSIVE PROTOTYPE</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-balance sm:text-4xl">一個網頁，每種螢幕都剛剛好</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            筆電、平板、手機裡跑的都是這個網站本身，用各自的真實寬度即時載入
            {interactive ? '——滑進螢幕裡捲捲看。' : '。'}
          </p>
        </Reveal>

        <div ref={rowRef} className="mt-10 sm:mt-14">
          {unit > 0 && (
            <div className="flex items-end justify-between">
              {/* 筆電：上蓋 + 底座 */}
              <figure className="flex flex-col items-center" style={{ width: laptop.footprint * unit }}>
                <div className="transition-transform duration-500 hover:-translate-y-1">
                  <Bezel
                    device={laptop}
                    unit={unit}
                    notch={
                      <span
                        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#3a4541]"
                        style={{ top: laptop.bezel[0] * unit * 0.35, width: 0.25 * unit, height: 0.25 * unit }}
                      />
                    }
                  >
                    <Screen device={laptop} unit={unit} interactive={interactive} />
                  </Bezel>
                </div>
                <div
                  className="relative bg-gradient-to-b from-[#e4e1da] via-[#cfcbc2] to-[#a9a49a] shadow-[0_14px_20px_-12px_rgba(31,58,49,0.6)]"
                  style={{
                    width: laptop.footprint * unit,
                    height: 0.75 * unit,
                    borderRadius: `${0.1 * unit}px ${0.1 * unit}px ${0.6 * unit}px ${0.6 * unit}px`,
                  }}
                >
                  <span
                    className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-md bg-[#b9b4aa]"
                    style={{ width: 4 * unit, height: 0.28 * unit }}
                  />
                </div>
              </figure>

              {/* 平板 */}
              <figure className="flex flex-col items-center" style={{ width: tablet.footprint * unit }}>
                <div className="transition-transform duration-500 hover:-translate-y-1">
                  <Bezel
                    device={tablet}
                    unit={unit}
                    notch={
                      <span
                        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#3a4541]"
                        style={{ top: tablet.bezel[0] * unit * 0.38, width: 0.22 * unit, height: 0.22 * unit }}
                      />
                    }
                  >
                    <Screen device={tablet} unit={unit} interactive={interactive} />
                  </Bezel>
                </div>
              </figure>

              {/* 手機：動態島 */}
              <figure className="flex flex-col items-center" style={{ width: phone.footprint * unit }}>
                <div className="transition-transform duration-500 hover:-translate-y-1">
                  <Bezel
                    device={phone}
                    unit={unit}
                    notch={
                      <span
                        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#111513]"
                        style={{ top: phone.bezel[0] * unit + 0.22 * unit, width: 1.9 * unit, height: 0.52 * unit }}
                      />
                    }
                  >
                    <Screen device={phone} unit={unit} interactive={interactive} />
                  </Bezel>
                </div>
              </figure>
            </div>
          )}

          {/* 裝置名稱：與上方三台對齊 */}
          {unit > 0 && (
            <div className="mt-4 flex justify-between">
              {DEVICES.map((d) => (
                <p
                  key={d.key}
                  className="flex flex-col items-center gap-1 text-center text-xs font-bold text-ink-soft sm:flex-row sm:justify-center sm:gap-1.5 sm:text-sm"
                  style={{ width: d.footprint * unit }}
                >
                  <UiIcon name={d.key} size={16} className="text-brand" />
                  <span>
                    {d.label}
                    <span className="ml-1 hidden font-display font-semibold text-ink-soft/70 sm:inline">{d.vw}px</span>
                  </span>
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
