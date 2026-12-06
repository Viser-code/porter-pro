import { steps } from '../data'

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 px-5 bg-ink-900 border-y border-white/5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
        <div className="lg:sticky lg:top-28 self-start">
          <span className="section-label">Прозрачно и просто</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-5 tracking-tight">Как проходит заказ</h2>
          <p className="text-white/55 max-w-sm">
            От заявки до разгрузки. Согласуем стоимость до начала работ.
          </p>
        </div>

        <ol className="relative">
          <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-brand via-brand/40 to-transparent" />
          {steps.map(({ num, title, desc, icon }) => (
            <li key={num} className="relative flex gap-6 pb-10 last:pb-0">
              <div className="relative z-10 shrink-0 w-14 h-14 rounded-2xl bg-ink-950 border border-brand/60 flex items-center justify-center text-2xl">
                {icon}
              </div>
              <div className="pt-1">
                <div className="text-brand text-xs font-bold tracking-widest mb-1">ШАГ {num}</div>
                <h3 className="text-xl font-extrabold mb-2">{title}</h3>
                <p className="text-white/55 leading-relaxed max-w-lg">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
