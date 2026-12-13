import { planPerks, plans } from '../content'
import { UiIcon } from './icons'
import { Reveal, Section } from './ui'

export default function Plans() {
  return (
    <Section
      id="plans"
      eyebrow="PLANS"
      title="比一杯燕麥拿鐵還無痛的日常補給"
      intro="對標台灣外食早餐 50–100 元的預算，單包落在 40–60 元。先用輕體驗盒找到你的剛剛好，再升級月訂盒。"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 100}>
            <div
              className={`relative flex h-full flex-col rounded-[2rem] p-6 transition hover:-translate-y-1 sm:p-8 ${
                p.highlight ? 'bg-brand text-white shadow-2xl shadow-brand/30' : 'border-2 border-oat-200 bg-white'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 right-6 rotate-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow">
                  主力方案
                </span>
              )}
              <h3 className="text-2xl font-black">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.highlight ? 'text-brand-soft' : 'text-ink-soft'}`}>
                {p.packs} 包・{p.combos}
              </p>
              <div className="mt-6 flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold">${p.deal.price}</span>
                <span className={`pb-1 line-through ${p.highlight ? 'text-brand-soft' : 'text-ink-soft'}`}>${p.price}</span>
              </div>
              <p className={`mt-1 text-sm font-bold ${p.highlight ? 'text-fiber' : 'text-accent'}`}>
                {p.deal.label}・平均每包 {p.perPack}
              </p>
              <p className="mt-6">{p.note}</p>
              <div className="mt-auto pt-8">
                <a
                  href="#note"
                  className={`block rounded-full px-6 py-3 text-center font-bold transition hover:-translate-y-0.5 ${
                    p.highlight ? 'bg-oat-50 text-ink' : 'bg-ink text-oat-50'
                  }`}
                >
                  先寫筆記配一盒
                  <UiIcon name="arrowRight" size={16} className="ml-1.5 -mt-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <ul className="flex flex-wrap justify-center gap-2">
          {planPerks.map((perk) => (
            <li key={perk} className="rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm">
              <UiIcon name="check" size={15} strokeWidth={2.6} className="mr-1.5 -mt-0.5 text-brand" />
              {perk}
            </li>
          ))}
        </ul>
      </Reveal>

    </Section>
  )
}
