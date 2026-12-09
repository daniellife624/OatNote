import { useState } from 'react'
import { perks } from '../content'
import { Reveal, Section } from './ui'

const sliders = [
  {
    key: 'sweet',
    label: '甜度',
    ends: ['太淡', '太甜'],
    low: '甜味比例稍微提高一點',
    high: '調降糖漿比例，甜度收斂一點',
  },
  {
    key: 'crunch',
    label: '脆度',
    ends: ['想要更酥鬆', '想要更脆'],
    low: '減少脆粒配料，口感更酥鬆',
    high: '多配烤玄米粒、綜合五穀脆這類脆粒配料',
  },
  {
    key: 'full',
    label: '飽足感',
    ends: ['不夠飽', '太撐了'],
    low: '提高毛豆比例，增加飽足感',
    high: '配料份量收斂一點，輕盈剛剛好',
  },
] as const

type Key = (typeof sliders)[number]['key']
const faces = ['😣', '🙁', '😊', '🙁', '😣']

export default function Feedback() {
  const [values, setValues] = useState<Record<Key, number>>({ sweet: 0, crunch: 0, full: 0 })

  const tweaks = sliders.flatMap((s) => {
    const v = values[s.key]
    if (v === 0) return []
    return [{ label: s.label, text: v < 0 ? s.low : s.high, strength: Math.abs(v) }]
  })

  return (
    <Section
      id="feedback"
      eyebrow="FEEDBACK LOOP"
      title="開箱後 3 秒輕量回饋"
      intro="掃描盒內 QR Code 連到 LINE 官方帳號，滑一滑就完成評分。OatNote 會自動更新你的筆記，作為下個月配方微調的依據。拖拉看看："
    >
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-7 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            {sliders.map((s) => {
              const v = values[s.key]
              return (
                <label key={s.key} className="block">
                  <span className="flex items-center justify-between font-bold">
                    {s.label}
                    <span className="text-2xl" aria-hidden>
                      {faces[v + 2]}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={1}
                    value={v}
                    onChange={(e) => setValues((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                    className="mt-2 w-full accent-ink"
                  />
                  <span className="mt-1 flex justify-between text-xs text-ink-soft">
                    <span>{s.ends[0]}</span>
                    <span>剛剛好</span>
                    <span>{s.ends[1]}</span>
                  </span>
                </label>
              )
            })}
          </div>

          <div className="rounded-3xl bg-ink p-6 text-oat-50 sm:p-8">
            <p className="text-sm font-bold text-oat-300">📒 OatNote 幫你記下了</p>
            <h3 className="mt-1 text-2xl font-black">下個月這樣調：</h3>
            {tweaks.length === 0 ? (
              <p key="ok" className="animate-pop mt-6 text-lg">完全剛剛好！下個月維持這個配方 👌</p>
            ) : (
              <ul className="mt-6 space-y-3">
                {tweaks.map((t) => (
                  <li key={t.label + t.text} className="animate-pop rounded-2xl bg-white/10 p-4">
                    <span className="text-sm text-oat-300">
                      {t.label}・{t.strength === 2 ? '明顯調整' : '微調'}
                    </span>
                    <p className="font-bold">{t.text}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 rounded-2xl bg-classic/90 p-4 text-sm font-bold text-white">🎁 {perks.feedbackReward}</p>
            <p className="mt-4 text-xs text-oat-300">＊示意互動，實際調整由配方系統依回饋計算。</p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
