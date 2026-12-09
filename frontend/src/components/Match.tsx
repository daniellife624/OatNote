import { useState } from 'react'
import { bases, quiz, segments, type BaseKey } from '../content'
import { baseColor } from '../theme'
import { Reveal, Section } from './ui'

function SegmentCard({ base }: { base: BaseKey }) {
  const seg = segments.find((s) => s.base === base)!
  const baseInfo = bases.find((b) => b.key === base)!
  const color = baseColor[base]
  return (
    <div className={`rounded-3xl p-6 ${color.soft}`}>
      <p className="text-sm font-bold text-ink-soft">{seg.title}</p>
      <p className="mt-1 flex items-center gap-2 text-xl font-black">
        <span className={`size-3 rounded-sm ${color.bg}`} />
        推薦基底：{baseInfo.name}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{seg.pain}</p>
      <p className="mt-2 leading-relaxed font-medium">{seg.pitch}</p>
      <p className="mt-4 text-sm font-bold">推薦主力風味</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {seg.flavors.map((f) => (
          <li key={f} className="rounded-full bg-white px-3 py-1 text-sm shadow-sm">
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Match() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<BaseKey[]>([])
  const [browse, setBrowse] = useState<BaseKey>('protein')

  const done = answers.length === quiz.questions.length
  const question = quiz.questions[step]

  // 計分：得票最多的類型；同分時依 protein → fiber → classic 的順序
  const result: BaseKey | null = done
    ? (['protein', 'fiber', 'classic'] as BaseKey[]).reduce((best, k) =>
        answers.filter((a) => a === k).length > answers.filter((a) => a === best).length ? k : best,
      )
    : null

  function answer(type: BaseKey) {
    setAnswers((prev) => [...prev, type])
    setStep((s) => s + 1)
  }

  function restart() {
    setAnswers([])
    setStep(0)
  }

  return (
    <Section id="match" eyebrow="FIND YOUR OATNOTE" title="找到你的脆脆念" intro={quiz.intro}>
      <Reveal>
        <div className="overflow-hidden rounded-3xl bg-ink text-oat-50 shadow-xl">
          <div className="h-1.5 bg-white/10">
            <div
              className="h-full bg-classic transition-all duration-500"
              style={{ width: `${(answers.length / quiz.questions.length) * 100}%` }}
            />
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-sm font-bold text-oat-300">《{quiz.title}》</p>

            {!done ? (
              <div key={step} className="animate-pop">
                <p className="mt-2 text-sm text-oat-300">
                  第 {step + 1} / {quiz.questions.length} 題
                </p>
                <h3 className="mt-1 text-2xl font-black sm:text-3xl">{question.q}</h3>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {question.options.map((o) => (
                    <button
                      key={o.text}
                      type="button"
                      onClick={() => answer(o.type)}
                      className="rounded-2xl bg-white/10 p-5 text-left font-medium transition hover:-translate-y-0.5 hover:bg-white hover:text-ink active:scale-[0.98]"
                    >
                      {o.text}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers((a) => a.slice(0, -1))
                      setStep((s) => s - 1)
                    }}
                    className="mt-4 text-sm text-oat-300 hover:text-oat-50"
                  >
                    ← 上一題
                  </button>
                )}
              </div>
            ) : (
              result && (
                <div className="animate-pop mt-2 grid gap-8 lg:grid-cols-2">
                  <div>
                    <p className="text-sm text-oat-300">你的飲控類型是</p>
                    <p className="mt-1 text-4xl font-black sm:text-5xl">
                      {quiz.results[result].emoji} {quiz.results[result].name}
                    </p>
                    <p className="mt-4 text-lg leading-relaxed">{quiz.results[result].desc}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href="#note" className="rounded-full bg-oat-50 px-6 py-3 font-bold text-ink transition hover:-translate-y-0.5">
                        用這個基底配一盒 →
                      </a>
                      <button
                        type="button"
                        onClick={restart}
                        className="rounded-full border-2 border-oat-300 px-6 py-3 font-bold text-oat-50 hover:bg-white/10"
                      >
                        再測一次
                      </button>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-white text-ink">
                    <SegmentCard base={result} />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </Reveal>

      {/* 直接瀏覽三大客群 */}
      <Reveal className="mt-12">
        <h3 className="text-xl font-black">不想測？直接看三種人怎麼吃</h3>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist">
          {segments.map((s) => (
            <button
              key={s.base}
              type="button"
              role="tab"
              aria-selected={browse === s.base}
              onClick={() => setBrowse(s.base)}
              className={`flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
                browse === s.base ? 'border-ink bg-white shadow-md' : 'border-transparent bg-white/60 hover:bg-white'
              }`}
            >
              <span className={`size-2.5 rounded-sm ${baseColor[s.base].bg}`} />
              {s.title}
            </button>
          ))}
        </div>
        <div key={browse} className="animate-pop mt-4">
          <SegmentCard base={browse} />
        </div>
      </Reveal>
    </Section>
  )
}
