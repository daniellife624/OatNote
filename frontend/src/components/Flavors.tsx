import { useState } from 'react'
import { flavorProcess, series, toppingMap, toppings, type ToppingKey } from '../content'
import { useCatalog } from '../hooks/useCatalog'
import { Illus, UiIcon } from './icons'
import { Reveal, Section, Sticker } from './ui'

function Matrix({
  pairInfo,
  focus,
  setFocus,
}: {
  pairInfo: ReturnType<typeof useCatalog>['pairInfo']
  focus: ToppingKey
  setFocus: (k: ToppingKey) => void
}) {
  const [cell, setCell] = useState<[ToppingKey, ToppingKey] | null>(['red_oolong', 'cocoa'])
  const info = cell ? pairInfo(...cell) : undefined

  return (
    <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
      <div className="overflow-x-auto">
        <table className="mx-auto border-separate border-spacing-[3px]" aria-label="10 款配料兩兩相容矩陣">
          <thead>
            <tr>
              <th />
              {toppings.map((t) => (
                <th key={t.key} scope="col" className="p-0">
                  <button type="button" onClick={() => setFocus(t.key)} aria-label={t.name}>
                    <Sticker k={t.key} size={28} className={focus === t.key ? 'scale-125' : 'opacity-80'} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {toppings.map((row) => (
              <tr key={row.key}>
                <th scope="row" className="p-0">
                  <button type="button" onClick={() => setFocus(row.key)} aria-label={row.name}>
                    <Sticker k={row.key} size={28} className={focus === row.key ? 'scale-125' : 'opacity-80'} />
                  </button>
                </th>
                {toppings.map((col) => {
                  if (row.key === col.key)
                    return <td key={col.key} className="size-7 rounded-md bg-oat-200/60 sm:size-8" aria-hidden />
                  const p = pairInfo(row.key, col.key)
                  const lit = focus === row.key || focus === col.key
                  const selected =
                    cell && ((cell[0] === row.key && cell[1] === col.key) || (cell[0] === col.key && cell[1] === row.key))
                  return (
                    <td key={col.key} className="p-0">
                      <button
                        type="button"
                        onMouseEnter={() => setCell([row.key, col.key])}
                        onFocus={() => setCell([row.key, col.key])}
                        onClick={() => setCell([row.key, col.key])}
                        aria-label={`${row.name} × ${col.name}：${p?.ok ? '可以配' : '避雷'}`}
                        className={`grid size-7 place-items-center rounded-md text-xs font-black transition sm:size-8 ${
                          p?.ok ? 'bg-brand-soft text-brand' : 'bg-accent/15 text-accent'
                        } ${lit ? '' : 'opacity-45'} ${selected ? 'scale-110 ring-2 ring-ink' : 'hover:scale-110'}`}
                      >
                        {p && <UiIcon name={p.ok ? 'check' : 'cross'} size={14} strokeWidth={2.6} />}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 flex justify-center gap-4 text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <span className="grid size-4 place-items-center rounded bg-brand-soft text-brand"><UiIcon name="check" size={11} strokeWidth={3} /></span>
            白名單 29 組
          </span>
          <span className="flex items-center gap-1">
            <span className="grid size-4 place-items-center rounded bg-accent/15 text-accent"><UiIcon name="cross" size={11} strokeWidth={3} /></span>
            黑名單 16 組
          </span>
        </p>
      </div>

      <div className="rounded-3xl bg-oat-50 p-6">
        {cell && info ? (
          <div key={cell.join()} className="animate-pop">
            <div className="flex items-center gap-2">
              <Sticker k={cell[0]} size={56} className="-rotate-6" />
              <span className="text-2xl font-black text-ink-soft">×</span>
              <Sticker k={cell[1]} size={56} className="rotate-6" />
            </div>
            <p className="mt-3 text-lg font-black">
              {toppingMap[cell[0]].name} × {toppingMap[cell[1]].name}
            </p>
            {info.ok ? (
              <p className="mt-2 leading-relaxed">
                <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 align-middle text-xs font-bold text-white"><UiIcon name="check" size={12} strokeWidth={2.6} />安全白名單</span>
                {info.reason}
              </p>
            ) : (
              <div className="mt-2 leading-relaxed">
                <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-white">
                  <UiIcon name="cross" size={12} strokeWidth={2.6} />
                  {info.group.title}
                </span>
                <p className="mt-2 text-ink-soft">{info.group.reason}</p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-ink-soft">滑過或點一下格子，看看這兩種配料合不合。</p>
        )}
        <p className="mt-6 border-t border-oat-200 pt-4 text-sm leading-relaxed text-ink-soft">
          10 款配料理論上有 C(10,2) = 45 種配對；為了杜絕黑暗料理，後端硬性隔離 16 組，只從 29 組驗證過的安全白名單裡配。
        </p>
      </div>
    </div>
  )
}

export default function Flavors() {
  const { catalog, error, retry, pairInfo } = useCatalog()
  const [focus, setFocus] = useState<ToppingKey>('red_oolong')
  const [view, setView] = useState<'library' | 'matrix'>('library')
  const [wiggle, setWiggle] = useState<ToppingKey | null>(null)
  const t = toppingMap[focus]
  const s = series.find((x) => x.key === t.series)!

  const partners = toppings.filter((o) => o.key !== focus).map((o) => ({ o, info: pairInfo(focus, o.key) }))
  const good = partners.filter((p) => p.info?.ok)
  const bad = partners.filter((p) => p.info && !p.info.ok)

  return (
    <Section
      id="flavors"
      eyebrow="TAIWAN FLAVOR LIBRARY"
      title="10 款台灣在地風味，兩兩配成你的一包"
      intro={flavorProcess}
      className="bg-white/50"
    >
      <div className="mb-6 flex gap-1 rounded-full bg-oat-100 p-1 sm:w-max" role="tablist">
        {(
          [
            ['library', '風味貼紙牆', 'grid'],
            ['matrix', '避雷配對矩陣', 'matrix'],
          ] as const
        ).map(([k, label, icon]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={view === k}
            onClick={() => setView(k)}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition ${
              view === k ? 'bg-white shadow-sm' : 'text-ink-soft hover:text-ink'
            }`}
          >
            <UiIcon name={icon} size={15} className="mr-1.5 -mt-0.5" />
            {label}
          </button>
        ))}
      </div>

      {view === 'library' ? (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="space-y-5">
              {series.map((sr) => (
                <div key={sr.key}>
                  <p className="flex items-center gap-2 text-sm font-bold text-ink-soft">
                    <Illus name={sr.icon} size={26} />
                    {sr.name}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {toppings
                      .filter((x) => x.series === sr.key)
                      .map((x) => (
                        <button
                          key={x.key}
                          type="button"
                          onClick={() => {
                            setFocus(x.key)
                            setWiggle(x.key)
                          }}
                          onAnimationEnd={() => setWiggle(null)}
                          aria-pressed={focus === x.key}
                          className={`flex w-24 flex-col items-center gap-1 rounded-2xl p-2 transition sm:w-28 ${
                            focus === x.key ? 'bg-white shadow-md' : 'hover:bg-white/70'
                          }`}
                        >
                          <Sticker k={x.key} size={72} className={wiggle === x.key ? 'animate-wiggle' : ''} />
                          <span className="text-xs font-bold">{x.name}</span>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div key={focus} className="animate-pop sticky top-20 rounded-[2rem] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <Sticker k={focus} size={96} />
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink-soft">
                    <Illus name={s.icon} size={20} />
                    {s.name}
                  </p>
                  <h3 className="text-2xl font-black">{t.name}</h3>
                </div>
              </div>
              <p className="mt-4 leading-relaxed">{t.desc}</p>
              <p className="mt-2 text-sm text-ink-soft">
                {s.process} 推薦吃法：{s.scene}。
              </p>

              {error && (
                <p className="mt-4 rounded-2xl bg-accent/10 p-3 text-sm">
                  {error}
                  <button type="button" onClick={retry} className="ml-2 font-bold underline">
                    重試
                  </button>
                </p>
              )}
              {catalog && (
                <>
                  <p className="mt-5 flex items-center gap-1.5 text-sm font-bold text-brand"><UiIcon name="check" size={15} strokeWidth={2.6} />最佳拍檔（{good.length}）</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {good.map(({ o, info }) => (
                      <li key={o.key}>
                        <button
                          type="button"
                          onClick={() => setFocus(o.key)}
                          title={info?.ok ? info.reason : ''}
                          className="flex items-center gap-1 rounded-full bg-brand-soft py-1 pr-3 pl-1 text-xs font-bold transition hover:bg-brand hover:text-white"
                        >
                          <Sticker k={o.key} size={22} />
                          {o.short}
                        </button>
                      </li>
                    ))}
                  </ul>
                  {bad.length > 0 && (
                    <>
                      <p className="mt-4 flex items-center gap-1.5 text-sm font-bold text-accent"><UiIcon name="cross" size={15} strokeWidth={2.6} />避雷不同袋（{bad.length}）</p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {bad.map(({ o, info }) => (
                          <li
                            key={o.key}
                            title={info && !info.ok ? info.group.title : ''}
                            className="flex items-center gap-1 rounded-full bg-accent/10 py-1 pr-3 pl-1 text-xs font-bold text-ink-soft line-through decoration-accent/60"
                          >
                            <Sticker k={o.key} size={22} className="opacity-60 grayscale" />
                            {o.short}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </>
              )}
            </div>
          </Reveal>
        </div>
      ) : (
        <Reveal>
          {catalog ? (
            <Matrix pairInfo={pairInfo} focus={focus} setFocus={setFocus} />
          ) : (
            <p className="rounded-3xl bg-white p-6 text-ink-soft">
              {error ?? '載入配對矩陣中…'}
              {error && (
                <button type="button" onClick={retry} className="ml-2 font-bold underline">
                  重試
                </button>
              )}
            </p>
          )}
        </Reveal>
      )}
    </Section>
  )
}
