import { useEffect, useState } from 'react'
import { brand } from '../content'

const links = [
  { id: 'why', label: '為什麼' },
  { id: 'match', label: '飲控診斷' },
  { id: 'bases', label: '三大基底' },
  { id: 'flavors', label: '風味庫' },
  { id: 'note', label: '30 秒筆記' },
  { id: 'box', label: '開箱' },
  { id: 'plans', label: '方案' },
  { id: 'about', label: '品牌' },
]

export default function Header() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      // 回到首頁頂部時，導覽列不標亮任何一項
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? 'bg-oat-50/90 shadow-sm backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-baseline gap-2 font-black" onClick={() => setOpen(false)}>
          <span className="text-xl">{brand.name}</span>
          <span className="text-sm text-ink-soft">{brand.en}</span>
        </a>

        <ul className="hidden gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  active === l.id ? 'bg-ink text-oat-50' : 'text-ink-soft hover:bg-oat-100 hover:text-ink'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="開啟選單"
        >
          <span className="block h-0.5 w-6 bg-ink transition" style={{ transform: open ? 'translateY(6px) rotate(45deg)' : '' }} />
          <span className={`my-1 block h-0.5 w-6 bg-ink transition ${open ? 'opacity-0' : ''}`} />
          <span className="block h-0.5 w-6 bg-ink transition" style={{ transform: open ? 'translateY(-6px) rotate(-45deg)' : '' }} />
        </button>
      </nav>

      {open && (
        <ul className="grid grid-cols-2 gap-2 px-5 pb-5 lg:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-white px-4 py-3 text-center font-medium shadow-sm"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
