import { useState, useEffect } from 'react'
import { PHONE, TEL_LINK, WA_LINK } from '../data'
import { useLang } from '../i18n'
import Icon from './Icon'
import Logo from './Logo'
import LangSwitch from './LangSwitch'

export default function NavBar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8)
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
      className={`fixed top-0 inset-x-0 z-50 bg-white border-b transition-shadow ${
        scrolled || open ? 'border-slate-200 shadow-sm' : 'border-transparent'
      }`}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-3">
        <a href="#hero" onClick={e => go(e, '#hero')} aria-label={t.common.home}>
          <Logo />
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {t.nav.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={e => go(e, href)}
              className="text-sm font-medium text-slate-600 hover:text-brand transition-colors">
              {label}
            </a>
          ))}
          <LangSwitch />
          <a
            href={TEL_LINK}
            className="bg-brand hover:bg-brand-dark text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            {PHONE}
          </a>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <LangSwitch />
          <button
            className="w-10 h-10 flex flex-col justify-center items-center gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label={t.common.menu}
            aria-expanded={open}>
            <span className={`block w-6 h-0.5 bg-navy transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-navy transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-navy transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-5 bg-white">
          {t.nav.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={e => go(e, href)}
              className="block py-3 text-slate-700 border-b border-slate-100 font-medium">
              {label}
            </a>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={TEL_LINK}
              className="flex items-center justify-center gap-2 bg-brand text-white py-3 rounded-lg font-semibold">
              <Icon name="phone" className="w-4 h-4" /> {t.common.call}
            </a>
            <a
              href={WA_LINK}
              className="flex items-center justify-center gap-2 border border-slate-300 text-navy py-3 rounded-lg font-semibold">
              <Icon name="chat" className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
