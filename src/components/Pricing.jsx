import { plans } from '../data'
import Icon from './Icon'

export default function Pricing() {
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className="py-16 lg:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Тарифы</h2>
          <p className="text-slate-600 mt-3">
            Фиксированная цена на популярные услуги. Для крупных заказов — индивидуальный расчёт.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map(({ name, sub, price, unit, highlight, features }) => (
            <div
              key={name}
              className={`rounded-xl p-6 flex flex-col border ${
                highlight ? 'bg-navy text-white border-navy' : 'bg-white border-slate-200'
              }`}>
              <div className={`text-sm ${highlight ? 'text-sky-200' : 'text-slate-500'}`}>{sub}</div>
              <h3 className="text-xl font-bold mt-1">{name}</h3>

              <div className="flex items-baseline gap-1.5 mt-4 mb-6">
                <span className={`text-3xl font-extrabold ${highlight ? 'text-white' : 'text-brand'}`}>{price}</span>
                <span className={`text-sm ${highlight ? 'text-sky-200' : 'text-slate-500'}`}>{unit}</span>
              </div>

              <ul className="flex-1 space-y-3 mb-7">
                {features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Icon
                      name="tick"
                      className={`w-4 h-4 mt-0.5 shrink-0 ${highlight ? 'text-sky-300' : 'text-brand'}`}
                      strokeWidth={2.5}
                    />
                    <span className={highlight ? 'text-slate-100' : 'text-slate-700'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo('#contact')}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  highlight
                    ? 'bg-white text-navy hover:bg-slate-100'
                    : 'bg-brand hover:bg-brand-dark text-white'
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
