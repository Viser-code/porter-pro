import { useLang } from '../i18n'
import StarRating from './StarRating'

export default function Reviews() {
  const { t } = useLang()

  return (
    <section id="reviews" className="py-16 lg:py-20 px-5 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">{t.reviews.title}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {t.reviews.items.map(r => (
            <figure key={r.name} className="bg-white border border-slate-200 rounded-xl p-6">
              <StarRating n={r.rating} />
              <blockquote className="text-slate-700 leading-relaxed mt-3 mb-5">{r.text}</blockquote>
              <figcaption className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light text-brand flex items-center justify-center font-bold shrink-0">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold leading-tight">{r.name}</div>
                  <div className="text-slate-500 text-sm">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
