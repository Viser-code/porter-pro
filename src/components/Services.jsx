import { services } from '../data'

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 items-end mb-12">
          <div>
            <span className="section-label">Что мы делаем</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 tracking-tight">Услуги Porter-tez</h2>
          </div>
          <p className="text-white/55 lg:max-w-md lg:ml-auto">
            Грузовое такси, услуги грузчиков и вывоз мусора для частных клиентов и бизнеса.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {services.map(({ icon, title, desc, tag }, i) => (
            <article
              key={title}
              className={`group relative overflow-hidden rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                i === 0
                  ? 'md:row-span-1 bg-gradient-to-br from-brand to-brand-glow text-ink-950 border-transparent'
                  : 'bg-ink-900 border-white/10 hover:border-brand/60'
              }`}>
              <span
                className={`absolute -right-2 -top-6 text-[8rem] font-extrabold leading-none select-none ${
                  i === 0 ? 'text-ink-950/10' : 'text-white/[0.04]'
                }`}>
                {String(i + 1).padStart(2, '0')}
              </span>

              {tag && (
                <span className="absolute top-5 right-5 bg-ink-950 text-brand text-xs font-bold px-3 py-1 rounded-full">
                  {tag}
                </span>
              )}

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 ${
                  i === 0 ? 'bg-ink-950/10' : 'bg-white/5'
                }`}>
                {icon}
              </div>
              <h3 className="text-2xl font-extrabold mb-3">{title}</h3>
              <p className={`leading-relaxed max-w-md ${i === 0 ? 'text-ink-950/75' : 'text-white/55'}`}>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
