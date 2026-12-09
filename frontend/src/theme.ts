import type { BaseKey } from './content'

/** 三色袋的 Tailwind class。Tailwind 需要完整的 class 字串，不能用字串拼接。 */
export const baseColor: Record<BaseKey, { bg: string; soft: string; text: string; ring: string }> = {
  protein: { bg: 'bg-protein', soft: 'bg-protein/10', text: 'text-protein', ring: 'ring-protein' },
  fiber: { bg: 'bg-fiber', soft: 'bg-fiber/10', text: 'text-fiber', ring: 'ring-fiber' },
  classic: { bg: 'bg-classic', soft: 'bg-classic/10', text: 'text-classic', ring: 'ring-classic' },
}

/** 三色袋的色碼，要和 index.css 的 --color-protein 等保持一致 */
export const baseHex: Record<BaseKey, string> = {
  protein: '#e0664a',
  fiber: '#2b7fb8',
  classic: '#b8860b',
}

/** 配對結果的組合顏色（已用 dataviz 驗證工具確認色盲可辨），畫面上一律搭配編號 */
export const comboColors = ['#2b7fb8', '#e0664a', '#8a5cc2', '#b8860b', '#c2457a']
