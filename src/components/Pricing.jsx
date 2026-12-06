import { plans } from '../data'

const Check = ({ dark }) => (
  <svg
    className={`w-5 h-5 shrink-0 ${dark ? 'text-ink-950' : 'text-brand'}`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
)

export default function Pricing() {
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className="py-20 lg:py-28 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-label">Без скрытых доплат</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4 tracking-tight">Тарифы</h2>
          <p className="text-white/55 max-w-md mx-auto">
            Фиксированная цена на популярные услуги. Для крупных заказов — индивидуальный расчёт.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {plans.map(({ name, sub, price, unit, highlight, features }) => (
            <div
              key={name}
              className={`relative rounded-3xl p-7 flex flex-col border ${
                highlight
                  ? 'bg-gradient-to-b from-brand to-brand-glow text-ink-950 border-transparent md:-translate-y-4 shadow-[0_20px_60px_-15px_rgba(255,106,26,0.55)]'
                  : 'bg-ink-900 border-white/10'
              }`}>
              {highlight && (
                <span className="absolute -top-3 left-7 bg-ink-950 text-brand text-xs font-bold px-3 py-1 rounded-full">
                  Выбор клиентов
                </span>
              )}
              <div className={`text-sm mb-1 ${highlight ? 'text-ink-950/70' : 'text-white/45'}`}>{sub}</div>
              <h3 className="text-2xl font-extrabold">{name}</h3>

              <div className="flex items-baseline gap-1.5 mt-5 mb-7">
                <span className={`text-4xl font-extrabold ${highlight ? '' : 'text-brand'}`}>{price}</span>
                <span className={`text-sm ${highlight ? 'text-ink-950/70' : 'text-white/45'}`}>{unit}</span>
              </div>

              <ul className="flex-1 space-y-3.5 mb-8">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <Check dark={highlight} />
                    <span className={`text-sm ${highlight ? 'text-ink-950/85' : 'text-white/70'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo('#contact')}
                className={`w-full py-3.5 rounded-full font-extrabold transition-all active:scale-95 ${
                  highlight
                    ? 'bg-ink-950 text-white hover:bg-ink-800'
                    : 'bg-white/5 border border-white/15 hover:bg-brand hover:text-ink-950 hover:border-brand'
                }`}>
                Оставить заявку
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
