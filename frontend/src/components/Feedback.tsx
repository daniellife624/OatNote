import { useEffect, useState } from 'react'
import { api, type Combo, type FeedbackResult, type Note } from '../api'
import { feedbackCopy, sampleNote } from '../content'
import { useBox } from '../store'
import BoxGrid, { type BoxRow } from './BoxGrid'
import { Face, Illus, UiIcon } from './icons'
import { Button, Reveal, Section } from './ui'

type Key = (typeof feedbackCopy.sliders)[number]['key']

const STATUS: Record<string, { text: string; className: string }> = {
  favorite: { text: '本月最愛・倍增', className: 'bg-accent text-white' },
  new: { text: '新加入', className: 'bg-brand text-white' },
  boosted: { text: '換高蛋白基底', className: 'bg-protein/15 text-protein' },
}

export default function Feedback() {
  const { plan, note } = useBox()
  const [sample, setSample] = useState<Combo[] | null>(null)
  const [sampleError, setSampleError] = useState<string | null>(null)

  // 還沒寫筆記的人，先用企劃書裡小美的盒子示範
  useEffect(() => {
    if (plan || sample) return
    api
      .pairing(sampleNote.note as Note)
      .then((p) => setSample(p.combos))
      .catch((e: Error) => setSampleError(e.message))
  }, [plan, sample])

  const combos = plan?.combos ?? sample
  return (
    <Section id="feedback" eyebrow="MEMORY LOOP" title="開箱後 3 秒回饋，下個月更懂你" intro={feedbackCopy.intro}>
      <Reveal>
        {/* 換了一盒（key 改變）就重設回饋 */}
        <Panel
          key={plan?.memo ?? 'sample'}
          combos={combos}
          exclude={plan ? (note?.exclude ?? []) : sampleNote.note.exclude}
          who={plan ? '你剛剛配出的盒子' : sampleNote.who}
          loadError={sampleError}
        />
      </Reveal>
    </Section>
  )
}

function Panel({
  combos,
  exclude,
  who,
  loadError,
}: {
  combos: Combo[] | null
  exclude: Note['exclude']
  who: string
  loadError: string | null
}) {
  const [values, setValues] = useState<Record<Key, number>>({ sweet: 0, crunch: 0, full: 0 })
  const [favorite, setFavorite] = useState<number | null>(null)
  const [result, setResult] = useState<FeedbackResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit() {
    if (!combos) return
    setLoading(true)
    setError(null)
    try {
      setResult(await api.feedback({ combos, exclude, ...values, favorite }))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }

  const multi = combos ? new Set(combos.map((c) => c.toppings.join())).size > 1 : false

  const thisMonth: BoxRow[] =
    combos?.map((c, i) => ({
      base: c.base,
      toppings: c.toppings,
      packs: c.packs,
      onClick: multi ? () => setFavorite((f) => (f === i ? null : i)) : undefined,
      selected: favorite === i,
      tag: favorite === i ? STATUS.favorite : c.kind === 'surprise' ? { text: '驚喜', className: 'bg-accent/15 text-accent' } : undefined,
    })) ?? []

  const nextMonth: BoxRow[] =
    result?.combos.map((c) => ({
      base: c.base,
      toppings: c.toppings,
      packs: c.packs,
      reason: c.reason,
      tag: STATUS[c.status],
    })) ?? []

  return (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="rounded-[2rem] bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-bold text-ink-soft">① {who}</p>
              <p className="mt-1 font-black">{multi ? '點一組標記「本月最愛」' : '這盒是專一命定盒，直接評分就好'}</p>
              <div className="mt-4">
                {combos ? (
                  <BoxGrid rows={thisMonth} animateKey={combos.map((c) => c.toppings.join()).join()} />
                ) : (
                  <p className="text-ink-soft">{loadError ?? '載入示範盒子中…'}</p>
                )}
              </div>
            </div>

            <div className="space-y-6 rounded-[2rem] bg-white p-5 shadow-sm sm:p-6">
              <p className="text-sm font-bold text-ink-soft">② 滑一滑，告訴我們吃起來怎麼樣</p>
              {feedbackCopy.sliders.map((s) => {
                const v = values[s.key]
                return (
                  <label key={s.key} className="block">
                    <span className="flex items-center justify-between font-bold">
                      {s.label}
                      <Face value={v} />
                    </span>
                    <input
                      type="range"
                      min={-2}
                      max={2}
                      step={1}
                      value={v}
                      onChange={(e) => setValues((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                      className="mt-2 w-full"
                    />
                    <span className="mt-1 flex justify-between text-xs text-ink-soft">
                      <span>{s.ends[0]}</span>
                      <span>剛剛好</span>
                      <span>{s.ends[1]}</span>
                    </span>
                  </label>
                )
              })}
              <Button onClick={submit} disabled={!combos || loading} className="w-full">
                {loading ? (
                  '記下來了，計算中…'
                ) : (
                  <>
                    <UiIcon name="send" size={17} />
                    送出回饋，看下個月
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="grain self-start rounded-[2rem] bg-ink p-5 text-oat-50 sm:p-6 lg:sticky lg:top-20">
            <p className="text-sm font-bold text-oat-300">③ OatNote 幫你記下了</p>
            {!result ? (
              <div className="grid min-h-80 place-items-center text-center">
                <div>
                  <span className="mx-auto grid size-20 place-items-center rounded-full bg-white/8">
                    <Illus name="gift" size={48} className="text-oat-300" />
                  </span>
                  <p className="mt-3 text-oat-200">送出回饋後，這裡會出現下個月的盒子</p>
                </div>
              </div>
            ) : (
              <div key={JSON.stringify(result)} className="animate-pop">
                <h3 className="mt-1 text-2xl font-black">下個月這樣配：</h3>
                <ul className="mt-4 space-y-2">
                  {result.next_notes.map((n) => (
                    <li key={n} className="rounded-2xl bg-white/10 p-3 text-sm font-bold">
                      {n}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-3xl bg-kraft/90 p-3 text-ink">
                  <BoxGrid rows={nextMonth} animateKey={JSON.stringify(result.combos)} />
                </div>
                {result.dropped.length > 0 && (
                  <p className="mt-3 text-xs text-oat-300">這期先休息：{result.dropped.join('、')}</p>
                )}
                {result.season_notes.length > 0 && (
                  <div className="mt-5">
                    <p className="text-sm font-bold text-oat-300">次季配方深度微調</p>
                    <ul className="mt-2 space-y-1 text-sm text-oat-200">
                      {result.season_notes.map((n) => (
                        <li key={n}>・{n}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            {error && <p className="mt-4 rounded-2xl bg-accent/30 p-3 text-sm">{error}</p>}
            <p className="mt-6 flex gap-2 rounded-2xl bg-accent p-4 text-sm font-bold text-white">
              <UiIcon name="gift" size={18} className="shrink-0" />
              {feedbackCopy.reward}
            </p>
          </div>
        </div>
  )
}
