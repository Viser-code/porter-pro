import { useLang } from '../i18n'

export default function Marquee() {
  const { t } = useLang()
  const items = t.marquee

  return (
    <div className="bg-brand text-white overflow-hidden py-3 select-none" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map(k => (
          <div key={k} className="flex shrink-0">
            {items.map(text => (
              <span key={`${k}-${text}`} className="flex items-center text-sm font-semibold uppercase tracking-wide">
                <span className="px-6 whitespace-nowrap">{text}</span>
                <span className="w-1.5 h-1.5 bg-white/60 rounded-full" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
