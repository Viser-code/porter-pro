import { useEffect, useState } from 'react'
import { PHONE, TEL_LINK, WA_LINK } from '../data'
import { useLang } from '../i18n'
import Icon from './Icon'

export default function FloatingButtons() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 100)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-4 inset-x-4 z-50 flex justify-center gap-2.5 pointer-events-none">
      <a
        href={TEL_LINK}
        className="pointer-events-auto flex flex-1 sm:flex-none items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-5 py-3 rounded-lg shadow-lg shadow-navy/20 transition-colors text-sm whitespace-nowrap">
        <Icon name="phone" className="w-4 h-4" />
        <span className="sm:hidden">{t.common.call}</span>
        <span className="hidden sm:inline">{PHONE}</span>
      </a>
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex flex-1 sm:flex-none items-center justify-center gap-2 bg-white hover:bg-slate-50 text-navy border border-slate-300 font-semibold px-5 py-3 rounded-lg shadow-lg shadow-navy/10 transition-colors text-sm whitespace-nowrap">
        <Icon name="chat" className="w-4 h-4 text-brand" />
        WhatsApp
      </a>
    </div>
  )
}
