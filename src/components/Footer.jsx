import { WA_LINK, TG_LINK, INSTA, PHONE, PHONE2, TEL_LINK, TEL_LINK2, ADDRESS } from '../data'
import { navLinks } from './NavBar'
import Logo from './Logo'

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy text-slate-300 pt-12 pb-24 md:pb-8 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div>
            <Logo dark withImage={false} />
            <p className="text-sm mt-4 max-w-xs text-slate-400">
              Портер такси, вывоз мусора и грузоперевозки по Бишкеку. Работаем 24/7.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-sm">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={e => go(e, href)}
                className="hover:text-white transition-colors w-fit">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2 text-sm">
            <a href={TEL_LINK} className="hover:text-white transition-colors w-fit">
              {PHONE}
            </a>
            <a href={TEL_LINK2} className="hover:text-white transition-colors w-fit">
              {PHONE2}
            </a>
            <span className="text-slate-400">{ADDRESS}</span>
            <div className="flex gap-4 mt-2">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4">
                WhatsApp
              </a>
              <a href={TG_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4">
                Telegram
              </a>
              <a href={INSTA} target="_blank" rel="noopener noreferrer" className="hover:text-white underline underline-offset-4">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <p className="text-slate-400 text-sm pt-6 border-t border-white/10">
          © 2019–2026 PorterPro. Портер такси, вывоз мусора и грузоперевозки по Бишкеку.
        </p>
      </div>
    </footer>
  )
}
