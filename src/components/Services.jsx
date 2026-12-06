import { useLang } from '../i18n'
import Icon from './Icon'

export default function Services() {
  const { t } = useLang()
  const s = t.services

  return (
    <section id="services" className="py-16 lg:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">{s.title}</h2>
          <p className="text-slate-600 mt-3">{s.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {s.items.map(({ icon, title, desc, tag }) => (
            <div key={icon + title} className="relative border border-slate-200 rounded-xl p-5 bg-white">
              {tag && (
                <span className="absolute top-4 right-4 bg-brand-light text-brand text-xs font-semibold px-2 py-0.5 rounded">
                  {tag}
                </span>
              )}
              <div className="w-11 h-11 rounded-lg bg-brand-light text-brand flex items-center justify-center mb-4">
                <Icon name={icon} className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
