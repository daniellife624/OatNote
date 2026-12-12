import type { BaseKey } from './content'

/** 三色袋的 Tailwind class。Tailwind 需要完整的 class 字串，不能用字串拼接。 */
export const baseColor: Record<BaseKey, { bg: string; soft: string; text: string; border: string }> = {
  protein: { bg: 'bg-protein', soft: 'bg-protein/10', text: 'text-protein', border: 'border-protein' },
  fiber: { bg: 'bg-fiber', soft: 'bg-fiber/15', text: 'text-[#8a6410]', border: 'border-fiber' },
  classic: { bg: 'bg-classic', soft: 'bg-classic/10', text: 'text-classic', border: 'border-classic' },
}

/** 三色袋的色碼，要和 index.css 的 --color-protein 等保持一致 */
export const baseHex: Record<BaseKey, string> = {
  protein: '#1b8a63',
  fiber: '#cc951f',
  classic: '#a94a2b',
}

/** 把品牌色混進牛皮紙米色，做出霧面低彩度的袋子顏色 */
export const tint = (hex: string, amount: number) => `color-mix(in oklab, ${hex} ${amount}%, #f1e4cf)`
