import { reviews } from '../data'
import StarRating from './StarRating'

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 lg:py-28 px-5 bg-ink-900 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-label">Нам доверяют</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 tracking-tight">Отзывы клиентов</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-5xl font-extrabold text-brand leading-none">5.0</span>
            <div>
              <StarRating n={5} />
              <div className="text-white/45 text-xs mt-1">по отзывам клиентов</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {reviews.map(r => (
            <figure
              key={r.name}
              className="relative bg-ink-950 border border-white/10 rounded-3xl p-7 hover:border-brand/50 transition-colors">
              <span className="absolute top-3 right-6 text-7xl font-serif leading-none text-brand/20 select-none">”</span>
              <StarRating n={r.rating} />
              <blockquote className="text-white/80 leading-relaxed mt-4 mb-7">{r.text}</blockquote>
              <figcaption className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                  style={{ backgroundColor: r.color }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-white/45 text-sm">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
