import type { ReactNode } from 'react'

/*
 * 全站圖示：跟商標同一套筆觸——圓頭線條、單色描邊，加一顆赤陶小圓點當記憶點。
 * Illus：48 格的插畫式圖示（選項、系列、價值…），預設品牌綠。
 * UiIcon：24 格的介面小圖示（勾、叉、箭頭…），顏色跟著文字走（currentColor）。
 */

const dot = (cx: number, cy: number, r = 2.6) => (
  <circle cx={cx} cy={cy} r={r} fill="var(--color-accent)" stroke="none" />
)
const seeds = (d: string) => <path d={d} strokeWidth="3.6" />

const ILLUS = {
  // ── 痛點 ──
  soggy: (
    <>
      <path d="M12 14h22l2 26a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2l2-26Z" />
      <path d="M12 14l1.5-5h19L34 14" />
      <path d="M16 24c2 1.5 4 1.5 6 0s4-1.5 6 0M16 31c2 1.5 4 1.5 6 0s4-1.5 6 0" />
      <path d="M40 6c2.2 3 3.3 5 3.3 6.6a3.3 3.3 0 0 1-6.6 0C36.7 11 37.8 9 40 6Z" />
      {dot(23, 37)}
    </>
  ),
  label: (
    <>
      <rect x="9" y="6" width="26" height="36" rx="3" />
      <path d="M14 13h16M14 20h16M14 27h6M14 34h12" />
      <circle cx="34" cy="31" r="7" fill="var(--color-oat-50)" />
      <path d="m39 36 5 5" />
      {dot(34, 31)}
    </>
  ),
  repeat: (
    <>
      <path d="M8 22h22a11 11 0 0 1-22 0Z" />
      <path d="M12 22c0-3 2-5 4-5s3 2 5 2 3-3 5-3" />
      <path d="M33 10a10 10 0 0 1 7 9.5" />
      <path d="m41.5 15.5-1.5 4-4-1.5" />
      <path d="M30 38a10 10 0 0 0 10-5" />
      {dot(19, 33)}
    </>
  ),
  calc: (
    <>
      <rect x="10" y="6" width="28" height="36" rx="4" />
      <rect x="15" y="11" width="18" height="8" rx="1.5" />
      <path d="M16 26h.01M24 26h.01M32 26h.01M16 32h.01M24 32h.01M16 38h.01M24 38h.01" strokeWidth="3.4" />
      <path d="M32 31v8" />
      {dot(29, 15)}
    </>
  ),

  // ── 風味系列 ──
  tea: (
    <>
      <path d="M10 20h24v5a12 12 0 0 1-24 0v-5Z" />
      <path d="M34 22h3a4.5 4.5 0 0 1 0 9h-4.5" />
      <path d="M17 7c-2 2.5 2 4.5 0 8M24 7c-2 2.5 2 4.5 0 8" />
      <path d="M8 42h30" />
      {dot(31, 11)}
    </>
  ),
  berry: (
    <>
      <path d="M24 17c8 0 13 4 13 10 0 8.5-7.5 15-13 15s-13-6.5-13-15c0-6 5-10 13-10Z" />
      <path d="M17 12.5 24 17l7-4.5M24 17V8" />
      {seeds('M19 25h.01M29 25h.01M24 30h.01M19 34h.01M29 34h.01')}
      {dot(24, 37.5, 2)}
    </>
  ),
  bean: (
    <>
      <ellipse cx="24" cy="25" rx="11" ry="15" transform="rotate(35 24 25)" />
      <path d="M15.5 34c6.5-3 9-8 9-12s3-7 8-8" />
      {dot(38, 9)}
    </>
  ),
  nut: (
    <>
      <path d="M24 6c8.5 6 12.5 14 12.5 21.5a12.5 12.5 0 0 1-25 0C11.5 20 15.5 12 24 6Z" />
      <path d="M24 14c-2.5 5-2.5 15 0 26" />
      {dot(31, 28)}
    </>
  ),

  // ── Q1 日常節奏／飲控人格 ──
  dumbbell: (
    <>
      <rect x="11" y="14" width="6" height="20" rx="2" />
      <rect x="31" y="14" width="6" height="20" rx="2" />
      <path d="M7 19v10M41 19v10M17 24h14" />
      {dot(24, 18)}
    </>
  ),
  wheat: (
    <>
      <path d="M24 43V12" />
      <path d="M24 19c-5 0-8-3-8-7 5 0 8 3 8 7ZM24 19c5 0 8-3 8-7-5 0-8 3-8 7Z" />
      <path d="M24 28c-5 0-8-3-8-7 5 0 8 3 8 7ZM24 28c5 0 8-3 8-7-5 0-8 3-8 7Z" />
      <path d="M24 37c-5 0-8-3-8-7 5 0 8 3 8 7ZM24 37c5 0 8-3 8-7-5 0-8 3-8 7Z" />
      {dot(24, 7)}
    </>
  ),
  bowl: (
    <>
      <path d="M7 23h34a17 17 0 0 1-34 0Z" />
      <path d="M18 42h12" />
      <path d="M12 23c3-3 6-3 9 0s6 3 9 0 5-3 7-1" />
      <path d="M33 6l-5 13" />
      {dot(17, 31)}
    </>
  ),
  daynight: (
    <>
      <circle cx="24" cy="24" r="10" />
      <path d="M24 14a10 10 0 0 1 0 20Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M24 5v4M24 39v4M5 24h4M10.6 10.6l2.8 2.8M10.6 37.4l2.8-2.8" />
      {dot(39, 10)}
    </>
  ),
  cookie: (
    <>
      <path d="M38.5 22.5a6 6 0 0 1-6.5-6.5 6 6 0 0 1-5.5-7A16 16 0 1 0 38.5 22.5Z" />
      {seeds('M17 21h.01M21 31h.01M29 29h.01M15 29h.01')}
      {dot(25, 21, 2.2)}
    </>
  ),

  // ── Q2 食用儀式 ──
  pouch: (
    <>
      <path d="M14 17h20l-2 24a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2l-2-24Z" />
      <path d="M14 17l3.5-6h13L34 17" />
      {seeds('M20 5h.01M26 3h.01M31 7h.01')}
      <path d="M19 26h10" />
      {dot(24, 33)}
    </>
  ),
  glass: (
    <>
      <path d="M13 8h22l-3.5 33a2 2 0 0 1-2 1.8h-11a2 2 0 0 1-2-1.8L13 8Z" />
      <path d="M14.5 19c3 2 6 2 9.5 0s6.5-2 9.5 0" />
      {seeds('M20 27h.01M27 31h.01M22 35h.01')}
      {dot(27, 25, 2)}
    </>
  ),
  swap: (
    <>
      <path d="M8 16h29l-6-6" />
      <path d="M40 32H11l6 6" />
      {dot(24, 24)}
    </>
  ),

  // ── Q4 甜度 ──
  leaf: (
    <>
      <path d="M9 39C9 21 21 9 39 9c0 18-12 30-30 30Z" />
      <path d="M9 39 29 19" />
      {dot(31, 27)}
    </>
  ),
  bubbletea: (
    <>
      <path d="M13 15h22l-3.2 26a2 2 0 0 1-2 1.8H18.2a2 2 0 0 1-2-1.8L13 15Z" />
      <path d="M11 15h26" />
      <path d="M26 15l5-10" />
      {seeds('M20 35h.01M26 36h.01M23 30h.01')}
      {dot(29, 30, 2)}
    </>
  ),
  honey: (
    <>
      <path d="M13 19h22v17a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7V19Z" />
      <rect x="15" y="11" width="18" height="8" rx="2" />
      <path d="M20 26h8M24 26v5" />
      {dot(24, 34)}
    </>
  ),

  // ── Q5 忌口 ──
  mug: (
    <>
      <path d="M9 18h23v11a10 10 0 0 1-10 10h-3A10 10 0 0 1 9 29V18Z" />
      <path d="M32 21h3a5 5 0 0 1 0 10h-3" />
      <path d="M16 6c-2 2.5 2 4.5 0 8M23 6c-2 2.5 2 4.5 0 8" />
      {dot(20.5, 28)}
    </>
  ),
  cinnamon: (
    <>
      <rect x="6" y="19" width="34" height="7" rx="3.5" transform="rotate(-30 23 22.5)" />
      <rect x="9" y="27" width="34" height="7" rx="3.5" transform="rotate(-30 26 30.5)" />
      <path d="M9.5 30.5a3 3 0 0 0 2.6 1.5M12.5 38.5a3 3 0 0 0 2.6 1.5" />
      {dot(37, 9)}
    </>
  ),
  sesame: (
    <>
      <path d="M17 10c4 2.5 5 7.5 2.5 11.5C15.5 19 14 14 17 10Z" />
      <path d="M33 14c1 4.5-1.5 9-6 10-1-4.5 1.5-9 6-10Z" />
      <path d="M19 28c4.5.5 7.5 4.5 7 9-4.5-.5-7.5-4.5-7-9Z" />
      <circle cx="35" cy="33" r="3.4" fill="var(--color-accent)" stroke="none" />
    </>
  ),
  plate: (
    <>
      <circle cx="25" cy="26" r="12" />
      <circle cx="25" cy="26" r="6.5" />
      <path d="M7 10v28M5 10v6a2 2 0 0 0 4 0v-6" />
      <path d="M43 10c-3.5 3-3.5 10 0 13v15" />
      {dot(25, 26, 2.2)}
    </>
  ),

  // ── Q6 探索冒險度 ──
  shield: (
    <>
      <path d="M24 6l14 5v11c0 9-6 16.5-14 20-8-3.5-14-11-14-20V11l14-5Z" />
      <path d="m18 24 5 5 8-9" />
      {dot(24, 12, 2)}
    </>
  ),
  gift: (
    <>
      <rect x="9" y="21" width="30" height="20" rx="2" />
      <rect x="7" y="15" width="34" height="6" rx="2" />
      <path d="M24 15v26" />
      <path d="M24 15c-3-6.5-11-7-10-1.5.5 2 4 1.5 10 1.5ZM24 15c3-6.5 11-7 10-1.5-.5 2-4 1.5-10 1.5Z" />
      {dot(24, 15, 2.2)}
    </>
  ),

  // ── 品牌價值 ──
  letter: (
    <>
      <rect x="7" y="12" width="34" height="25" rx="3" />
      <path d="m8 14 16 12 16-12" />
      {dot(35, 31)}
    </>
  ),
  scale: (
    <>
      <path d="M24 8v32M16 40h16M9 14h30" />
      <path d="M9 14 4.5 26M9 14l4.5 12M39 14l-4.5 12M39 14l4.5 12" />
      <path d="M4 26a5 5 0 0 0 10 0ZM34 26a5 5 0 0 0 10 0Z" />
      {dot(24, 14)}
    </>
  ),
  sliders: (
    <>
      <path d="M9 14h30M9 24h30M9 34h30" />
      <circle cx="17" cy="14" r="3.5" fill="var(--color-oat-50)" />
      <circle cx="31" cy="24" r="3.5" fill="var(--color-oat-50)" />
      <circle cx="22" cy="34" r="3.6" fill="var(--color-accent)" stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IllusName = keyof typeof ILLUS

/** 插畫式圖示（48 格） */
export function Illus({
  name,
  size = 48,
  className = 'text-brand',
  label,
}: {
  name: IllusName
  size?: number
  className?: string
  label?: string
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {ILLUS[name]}
    </svg>
  )
}

const UI = {
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  cross: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  flip: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M19.5 4.5v4h-4" />
    </>
  ),
  restart: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" />
      <path d="M4.5 4.5v4h4" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z" />
      <path d="m13.5 7 3 3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="10" width="16" height="10" rx="1.5" />
      <path d="M3 7.5h18v2.5H3zM12 7.5V20" />
      <path d="M12 7.5C10.5 4 6.5 4 7 6.5c.3 1 2 1 5 1ZM12 7.5c1.5-3.5 5.5-3.5 5-1-.3 1-2 1-5 1Z" />
    </>
  ),
  box: (
    <>
      <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
    </>
  ),
  note: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </>
  ),
  swap: <path d="M5 8h13l-3.5-3.5M19 16H6l3.5 3.5" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  sparkle: <path d="M12 3.5 13.8 10l6.7 2-6.7 2L12 20.5 10.2 14l-6.7-2 6.7-2L12 3.5Z" />,
  send: (
    <>
      <path d="M20.5 3.5 3.5 10.5l7 3 3 7 7-17Z" />
      <path d="m10.5 13.5 4-4" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  matrix: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 9.5h16M4 14.5h16M9.5 4v16M14.5 4v16" />
    </>
  ),
  bowl: (
    <>
      <path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z" />
      <path d="M9 20.5h6" />
    </>
  ),
  dumbbell: <path d="M6 8v8M18 8v8M3.5 10.5v3M20.5 10.5v3M6 12h12" />,
  person: (
    <>
      <circle cx="12" cy="6.8" r="3.3" />
      <path d="M5 21v-1.5a7 7 0 0 1 14 0V21" />
    </>
  ),
  laptop: (
    <>
      <rect x="4.5" y="5" width="15" height="10" rx="1.5" />
      <path d="M2.5 18.5h19" />
    </>
  ),
  tablet: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.2" />
      <path d="M11 5.5h2" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type UiName = keyof typeof UI

/** 介面小圖示（24 格），顏色跟著文字 */
export function UiIcon({
  name,
  size = 16,
  className = '',
  strokeWidth = 2,
}: {
  name: UiName
  size?: number
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
    >
      {UI[name]}
    </svg>
  )
}

/** 回饋滑桿的表情：0 是微笑，越偏離越皺眉 */
export function Face({ value, size = 28 }: { value: number; size?: number }) {
  const off = Math.abs(value)
  const mouth = off === 0 ? 'M8 13.5c2.2 2.6 5.8 2.6 8 0' : off === 1 ? 'M8.5 15h7' : 'M8 16.5c2.2-2.6 5.8-2.6 8 0'
  const color = off === 0 ? 'var(--color-brand)' : off === 1 ? '#8a6410' : 'var(--color-accent)'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 9.5h.01M15 9.5h.01" strokeWidth="2.6" />
      <path d={mouth} className="transition-all duration-300" />
    </svg>
  )
}
