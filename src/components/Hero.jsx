import { TEL_LINK, PHONE, TEL_LINK2, PHONE2 } from '../data'
import Icon from './Icon'

const stats = [
  { val: '20 мин', label: 'Среднее время подачи' },
  { val: '6 000+', label: 'Успешных заказов' },
  { val: '24/7', label: 'Принимаем заявки' },
]

const tags = ['Грузоперевозки по городу', 'Вывоз мусора', 'Портер на заказ']

export default function Hero() {
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="pt-28 pb-14 lg:pt-32 lg:pb-20 bg-surface">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-sm font-semibold text-brand mb-4">Работаем 24/7 · Подача от 20 минут</p>

          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
            Грузовое такси
            <br />
            и вывоз мусора
            <span className="block text-2xl sm:text-3xl font-bold text-slate-500 mt-2">в Бишкеке</span>
          </h1>

          <p className="text-slate-600 text-lg max-w-lg mb-6 leading-relaxed">
            Перевозим стройматериалы, доставляем бытовую технику, вывозим строительный мусор по
            Бишкеку и области. Фиксируем цену <strong className="text-navy">до выезда</strong>.
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-1 mb-8 text-sm text-slate-600">
            {tags.map(t => (
              <li key={t} className="flex items-center gap-1.5">
                <Icon name="tick" className="w-4 h-4 text-brand" strokeWidth={2.5} />
                {t}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <button
              onClick={() => scrollTo('#contact')}
              className="bg-brand hover:bg-brand-dark text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
              Заказать портер
            </button>
            <a
              href={TEL_LINK}
              className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-brand hover:text-brand font-semibold px-5 py-3.5 rounded-lg transition-colors">
              <Icon name="phone" className="w-4 h-4" /> {PHONE}
            </a>
            <a
              href={TEL_LINK2}
              className="flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-brand hover:text-brand font-semibold px-5 py-3.5 rounded-lg transition-colors">
              <Icon name="phone" className="w-4 h-4" /> {PHONE2}
            </a>
          </div>
        </div>

        <img
          src="/logo.webp"
          alt="PorterPro — грузовое такси"
          className="w-full max-w-md lg:max-w-none mx-auto rounded-xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 mt-12 lg:mt-16">
        <dl className="grid grid-cols-3 border-t border-slate-200 pt-6 gap-4">
          {stats.map(({ val, label }) => (
            <div key={val}>
              <dt className="text-2xl sm:text-3xl font-extrabold text-navy whitespace-nowrap">{val}</dt>
              <dd className="text-slate-500 text-xs sm:text-sm mt-1 leading-snug">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
