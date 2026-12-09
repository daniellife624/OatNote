import { brand, values } from '../content'
import { Reveal, Section } from './ui'

const year = new Date().getFullYear()

export function About() {
  return (
    <Section id="about" eyebrow="ABOUT US" title="我們為什麼叫「脆脆念」" intro={brand.nameStory}>
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-bold text-ink-soft">品牌使命 Mission</p>
            <p className="mt-3 text-lg leading-relaxed">{brand.mission}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="h-full rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-bold text-ink-soft">品牌願景 Vision</p>
            <p className="mt-3 text-lg leading-relaxed">{brand.vision}</p>
          </div>
        </Reveal>
      </div>

      <h3 className="mt-14 text-2xl font-black">核心價值</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.en} delay={i * 100}>
            <div className="group h-full rounded-3xl border-2 border-oat-200 bg-oat-50 p-6 transition hover:-translate-y-1 hover:border-ink hover:bg-white hover:shadow-lg">
              <p className="text-4xl font-black text-oat-300 transition group-hover:text-ink">0{i + 1}</p>
              <h4 className="mt-3 text-lg font-black">{v.zh}</h4>
              <p className="text-xs font-bold tracking-wider text-ink-soft">{v.en}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{v.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-16 text-oat-50">
      <div className="mx-auto max-w-6xl">
        <p className="text-3xl font-black">
          {brand.name} <span className="text-xl text-oat-300">{brand.en}</span>
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{brand.slogan}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {brand.taglines.map((t) => (
            <li key={t} className="rounded-full bg-white/10 px-4 py-1.5 text-sm">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t border-white/15 pt-6 text-sm text-oat-300">
          <p>© {year} 脆脆念 OatNote</p>
        </div>
      </div>
    </footer>
  )
}
