import { useState, useEffect } from 'react'
import { PHONE, TEL_LINK, WA_LINK } from '../data'

export const navLinks = [
  ['#services', 'Услуги'],
  ['#process', 'Как работаем'],
  ['#pricing', 'Тарифы'],
  ['#reviews', 'Отзывы'],
  ['#contact', 'Контакты'],
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-ink-950/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#hero" onClick={e => go(e, '#hero')} className="flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-xl bg-white overflow-hidden flex items-center justify-center">
            <img src="/logoPorter.png" alt="Porter-tez" className="w-full h-full object-cover" />
          </span>
          <span className="font-extrabold text-lg tracking-tight">
            Porter<span className="text-brand">-tez</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={e => go(e, href)}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              {label}
            </a>
          ))}
          <a
            href={TEL_LINK}
            className="bg-brand hover:bg-brand-soft text-ink-950 text-sm font-bold px-5 py-2.5 rounded-full transition-colors">
            {PHONE}
          </a>
        </nav>

        <button
          className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
          aria-expanded={open}>
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-6">
          {navLinks.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={e => go(e, href)}
              className="block py-3.5 text-white/80 border-b border-white/10 font-medium">
              {label}
            </a>
          ))}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a href={TEL_LINK} className="bg-brand text-ink-950 text-center py-3 rounded-xl font-bold">
              📞 Позвонить
            </a>
            <a href={WA_LINK} className="bg-green-500 text-ink-950 text-center py-3 rounded-xl font-bold">
              💬 WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
