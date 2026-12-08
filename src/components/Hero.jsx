import { TEL_LINK, PHONE } from '../data'
import { useLang } from '../i18n'
import Icon from './Icon'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="pt-28 pb-14 lg:pt-32 lg:pb-24 bg-surface">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-sm font-semibold text-brand mb-4">{h.badge}</p>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
            {h.title1}
            <br />
            {h.title2}{' '}
            <span className="block text-2xl sm:text-3xl font-bold text-slate-500 mt-2">{h.title3}</span>
          </h1>

          <p className="text-slate-600 text-lg max-w-lg mb-6 leading-relaxed">
            {h.textBefore}
            <strong className="text-navy">{h.textBold}</strong>
            {h.textAfter}
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-1 mb-8 text-sm text-slate-600">
            {h.tags.map(tag => (
              <li key={tag} className="flex items-center gap-1.5">
                <Icon name="tick" className="w-4 h-4 text-brand" strokeWidth={2.5} />
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <button
              onClick={() => scrollTo('#contact')}
              className="bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
              {h.cta}
            </button>
            <a
              href={TEL_LINK}
              className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-brand hover:text-brand font-semibold px-5 py-3.5 rounded-lg transition-colors">
              <Icon name="phone" className="w-4 h-4" /> {PHONE}
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:gap-4">
          {h.stats.map(({ val, label }) => (
            <div
              key={val}
              className="bg-white border border-slate-200 rounded-xl p-4 lg:p-6 lg:flex lg:items-center lg:gap-6">
              <dt className="text-2xl lg:text-4xl font-extrabold text-brand whitespace-nowrap lg:w-40">{val}</dt>
              <dd className="text-slate-500 text-xs lg:text-base mt-1 lg:mt-0 leading-snug">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
