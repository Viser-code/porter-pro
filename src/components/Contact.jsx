import { useState } from 'react'
import {
  PHONE,
  PHONE2,
  TEL_LINK,
  TEL_LINK2,
  WA_LINK,
  TG_LINK,
  TG_HANDLE,
  INSTA,
  ADDRESS,
  ADDRESS_LINK,
  SERVICE_OPTIONS,
} from '../data'

const contactItems = [
  { icon: '📞', title: 'Телефон', val: PHONE, href: TEL_LINK },
  { icon: '📞', title: 'Телефон 2', val: PHONE2, href: TEL_LINK2 },
  { icon: '💬', title: 'WhatsApp', val: PHONE2, href: WA_LINK },
  { icon: '✈️', title: 'Telegram', val: TG_HANDLE, href: TG_LINK },
  { icon: '📍', title: 'Адрес', val: ADDRESS, href: ADDRESS_LINK },
]

const inputCls =
  'w-full bg-ink-950 border border-white/10 focus:border-brand focus:outline-none rounded-xl px-4 py-3.5 text-white placeholder-white/30 transition-colors'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: SERVICE_OPTIONS[0], comment: '' })
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  // Заявка уходит в WhatsApp с готовым текстом
  const submit = e => {
    e.preventDefault()
    const text = [
      'Здравствуйте! Хочу заказать портер.',
      `Имя: ${form.name}`,
      `Телефон: ${form.phone}`,
      `Услуга: ${form.service}`,
      form.comment && `Комментарий: ${form.comment}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`${WA_LINK}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="py-20 lg:py-28 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 max-w-2xl">
          <span className="section-label">Мы рядом</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-3 mb-4 tracking-tight">Свяжитесь с Porter-tez</h2>
          <p className="text-white/55">
            Работаем 24/7. Звоните, пишите в мессенджер или приходите в офис.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Форма */}
          <form onSubmit={submit} className="bg-ink-900 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-extrabold">Быстрая заявка</h3>
            <input
              required
              className={inputCls}
              placeholder="Ваше имя"
              value={form.name}
              onChange={set('name')}
            />
            <input
              required
              type="tel"
              className={inputCls}
              placeholder="Телефон"
              value={form.phone}
              onChange={set('phone')}
            />
            <select className={inputCls} value={form.service} onChange={set('service')}>
              {SERVICE_OPTIONS.map(o => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              className={inputCls}
              placeholder="Адрес, что везём, когда нужно"
              value={form.comment}
              onChange={set('comment')}
            />
            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-soft text-ink-950 font-extrabold py-4 rounded-full transition-all active:scale-95 text-lg">
              Отправить в WhatsApp
            </button>
            <p className="text-white/40 text-xs text-center">
              Откроется WhatsApp с готовым сообщением — останется нажать «Отправить».
            </p>
          </form>

          {/* Контакты */}
          <div className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactItems.map(({ icon, title, val, href }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 bg-ink-900 border border-white/10 rounded-2xl p-5 hover:border-brand/60 transition-colors group">
                  <span className="text-2xl">{icon}</span>
                  <div className="min-w-0">
                    <div className="text-white/40 text-xs mb-0.5">{title}</div>
                    <span className="font-bold group-hover:text-brand transition-colors break-words">{val}</span>
                  </div>
                </a>
              ))}
              <a
                href={INSTA}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-ink-900 border border-white/10 rounded-2xl p-5 hover:border-brand/60 transition-colors group">
                <span className="text-2xl">📸</span>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Instagram</div>
                  <span className="font-bold group-hover:text-brand transition-colors">amanat_porter_kg</span>
                </div>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={TEL_LINK}
                className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-soft text-ink-950 font-extrabold py-4 rounded-full transition-all active:scale-95">
                📞 Позвонить сейчас
              </a>
              <a
                href={WA_LINK}
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-ink-950 font-extrabold py-4 rounded-full transition-all active:scale-95">
                💬 WhatsApp
              </a>
            </div>

            <div className="border border-brand/30 bg-brand/10 rounded-2xl p-4 text-center">
              <p className="text-brand-soft text-sm">
                🕐 Работаем <strong>24/7</strong>. Принимаем наличный и безналичный расчёт, заключаем договор.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
