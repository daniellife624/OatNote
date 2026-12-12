import { useEffect, useState } from 'react'
import { brand } from '../content'
import { UiIcon } from './icons'

const links = [
  { id: 'why', label: '為什麼' },
  { id: 'bases', label: '三大基底' },
  { id: 'flavors', label: '風味庫' },
  { id: 'note', label: '飲食筆記' },
  { id: 'feedback', label: '回饋閉環' },
  { id: 'plans', label: '方案' },
  { id: 'launch', label: '快閃站' },
  { id: 'about', label: '品牌' },
]

export default function Header() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      if (window.scrollY < window.innerHeight * 0.5) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // 畫面中間經過哪個區塊，就把導覽列的那一項標亮
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  // 手機選單打開時鎖住背景捲動
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? 'bg-oat-50/90 shadow-[0_1px_0_rgba(31,58,49,0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2"
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img
            src="/images/logo-mark.webp"
            alt=""
            width={26}
            height={32}
            className="h-8 w-auto transition group-hover:-rotate-6"
          />
          <span className="text-xl font-black text-brand-dark">{brand.name}</span>
          <span className="font-display text-sm font-semibold text-ink-soft">{brand.en}</span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                  active === l.id ? 'bg-ink text-oat-50' : 'text-ink-soft hover:bg-oat-100 hover:text-ink'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#note"
            className="hidden rounded-full bg-brand px-4 py-2 text-sm font-bold text-white shadow-md shadow-brand/20 transition hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-block"
          >
            <UiIcon name="pen" size={15} className="mr-1.5 -mt-0.5" />寫我的筆記
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-oat-100 xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? '關閉選單' : '開啟選單'}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span className={`absolute top-1.5 left-0 block h-0.5 w-5 rounded bg-ink transition ${open ? 'opacity-0' : ''}`} />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-4rem)] overflow-y-auto px-5 pb-8 xl:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {links.map((l, i) => (
              <li key={l.id} className="animate-pop" style={{ animationDelay: `${i * 30}ms` }}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-4 text-center font-bold shadow-sm ${
                    active === l.id ? 'bg-ink text-oat-50' : 'bg-white'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#note"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-2xl bg-brand px-4 py-4 text-center font-bold text-white"
          >
            <UiIcon name="pen" size={16} className="mr-2 -mt-0.5" />30 秒寫我的飲食筆記
          </a>
        </div>
      )}
    </header>
  )
}
