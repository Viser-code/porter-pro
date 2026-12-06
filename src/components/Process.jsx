import { steps } from '../data'
import Icon from './Icon'

export default function Process() {
  return (
    <section id="process" className="py-16 lg:py-20 px-5 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Как проходит заказ</h2>
          <p className="text-slate-600 mt-3">От заявки до разгрузки. Согласуем стоимость до начала работ.</p>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(({ num, title, desc, icon }) => (
            <li key={num} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-extrabold text-slate-300">{num}</span>
                <Icon name={icon} className="w-6 h-6 text-brand" />
              </div>
              <h3 className="font-bold text-base mb-2">{title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
