import { WA_LINK, TG_LINK, INSTA, PHONE, PHONE2, TEL_LINK, TEL_LINK2 } from '../data'
import { navLinks } from './NavBar'

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-ink-900 border-t border-white/10 pt-14 pb-28 md:pb-10 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-[1.2fr_1fr_1fr] gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-xl bg-white overflow-hidden">
                <img src="/logoPorter.png" alt="Porter-tez" className="w-full h-full object-cover" />
              </span>
              <span className="font-extrabold text-xl">
                Porter<span className="text-brand">-tez</span>
              </span>
            </div>
            <p className="text-white/45 text-sm max-w-xs">
              Портер такси, вывоз мусора и грузоперевозки по Бишкеку. Работаем 24/7.
            </p>
          </div>

          <nav className="flex flex-col gap-2.5">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={e => go(e, href)}
                className="text-white/55 hover:text-brand text-sm transition-colors w-fit">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 text-sm">
            <a href={TEL_LINK} className="text-white/80 hover:text-brand transition-colors w-fit">
              📞 {PHONE}
            </a>
            <a href={TEL_LINK2} className="text-white/80 hover:text-brand transition-colors w-fit">
              📞 {PHONE2}
            </a>
            <div className="flex flex-wrap gap-2 mt-2">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/15 hover:border-green-400 hover:text-green-400 px-4 py-2 rounded-full transition-colors">
                💬 WhatsApp
              </a>
              <a
                href={TG_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/15 hover:border-sky-400 hover:text-sky-400 px-4 py-2 rounded-full transition-colors">
                ✈️ Telegram
              </a>
              <a
                href={INSTA}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/15 hover:border-pink-400 hover:text-pink-400 px-4 py-2 rounded-full transition-colors">
                📸 Instagram
              </a>
            </div>
          </div>
        </div>

        <p className="text-white/35 text-sm pt-6 border-t border-white/10">
          © 2019–2026 Porter-tez. Портер такси, вывоз мусора и грузоперевозки по Бишкеку.
        </p>
      </div>
    </footer>
  )
}
