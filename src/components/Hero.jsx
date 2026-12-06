import { TEL_LINK, PHONE, TEL_LINK2, PHONE2 } from '../data'

const stats = [
  { val: '20 мин', label: 'Среднее время подачи' },
  { val: '6 000+', label: 'Успешных заказов' },
  { val: '24/7', label: 'Принимаем заявки' },
]

const tags = ['Грузоперевозки по городу', 'Вывоз мусора', 'Портер на заказ']

export default function Hero() {
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* фон: сетка + свечение */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute -top-32 right-0 w-[520px] h-[520px] bg-brand/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-[380px] h-[380px] bg-brand-glow/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 border border-white/15 bg-white/5 rounded-full pl-2 pr-4 py-1.5 mb-7">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
            </span>
            <span className="text-sm text-white/80 font-medium">Работаем 24/7 · Подача от 20 минут</span>
          </div>

          <h1 className="text-[2.6rem] sm:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight mb-6">
            Грузовое такси
            <br />
            <span className="bg-gradient-to-r from-brand to-brand-glow bg-clip-text text-transparent">
              и вывоз мусора
            </span>
            <br />
            <span className="text-white/40 text-3xl sm:text-4xl lg:text-5xl">в Бишкеке</span>
          </h1>

          <p className="text-white/65 text-lg max-w-xl mb-8 leading-relaxed">
            Перевозим стройматериалы, доставляем бытовую технику, вывозим строительный мусор по
            Бишкеку и области. Фиксируем цену <strong className="text-white">до выезда</strong>.
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {tags.map(t => (
              <span key={t} className="border border-white/15 text-white/70 text-sm px-3.5 py-1.5 rounded-full">
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <button
              onClick={() => scrollTo('#contact')}
              className="bg-brand hover:bg-brand-soft text-ink-950 font-extrabold px-8 py-4 rounded-full text-lg transition-all active:scale-95 shadow-[0_8px_30px_-6px_rgba(255,106,26,0.6)]">
              Заказать портер
            </button>
            <a
              href={TEL_LINK}
              className="flex items-center justify-center gap-2 border border-white/20 hover:border-brand hover:text-brand font-semibold px-6 py-4 rounded-full transition-all active:scale-95">
              <span>📞</span> {PHONE}
            </a>
            <a
              href={TEL_LINK2}
              className="flex items-center justify-center gap-2 border border-white/20 hover:border-brand hover:text-brand font-semibold px-6 py-4 rounded-full transition-all active:scale-95">
              <span>📞</span> {PHONE2}
            </a>
          </div>
        </div>

        {/* Правая колонка: логотип-карточка + статистика */}
        <div className="relative">
          <div className="relative bg-white rounded-[2rem] p-6 sm:p-10 rotate-2 shadow-2xl shadow-brand/20 max-w-md mx-auto">
            <img
              src="/logoPorter.png"
              alt="Porter-tez — грузовое такси"
              className="w-full h-auto -rotate-2 select-none"
              draggable="false"
            />
            <div className="absolute -bottom-5 left-2 sm:-left-5 bg-ink-900 border border-white/10 rounded-2xl px-5 py-3 -rotate-2 shadow-xl">
              <div className="text-brand font-extrabold text-2xl leading-none">от 900 сом</div>
              <div className="text-white/50 text-xs mt-1">портер по городу / час</div>
            </div>
          </div>
        </div>
      </div>

      {/* Статистика */}
      <div className="relative max-w-7xl mx-auto px-5 mt-20">
        <div className="grid grid-cols-3 border border-white/10 rounded-2xl bg-white/[0.03] divide-x divide-white/10">
          {stats.map(({ val, label }) => (
            <div key={val} className="p-4 sm:p-7 text-center sm:text-left">
              <div className="text-brand font-extrabold text-xl sm:text-4xl whitespace-nowrap">{val}</div>
              <div className="text-white/50 text-xs sm:text-sm mt-1 leading-tight">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
