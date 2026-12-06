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
import Icon from './Icon'

const contactItems = [
  { icon: 'phone', title: 'Телефон', val: PHONE, href: TEL_LINK },
  { icon: 'phone', title: 'Телефон', val: PHONE2, href: TEL_LINK2 },
  { icon: 'chat', title: 'WhatsApp', val: PHONE, href: WA_LINK },
  { icon: 'send', title: 'Telegram', val: TG_HANDLE, href: TG_LINK },
  { icon: 'instagram', title: 'Instagram', val: 'amanat_porter_kg', href: INSTA },
  { icon: 'pin', title: 'Адрес', val: ADDRESS, href: ADDRESS_LINK },
]

const inputCls =
  'w-full bg-white border border-slate-300 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none rounded-lg px-4 py-3 placeholder-slate-400'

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
    <section id="contact" className="py-16 lg:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Свяжитесь с PorterPro</h2>
          <p className="text-slate-600 mt-3">
            Работаем 24/7. Звоните, пишите в мессенджер или приходите в офис.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {contactItems.map(({ icon, title, val, href }) => (
                <a
                  key={title + val}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 border border-slate-200 hover:border-brand rounded-xl p-4 transition-colors">
                  <Icon name={icon} className="w-5 h-5 text-brand mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-slate-500 text-xs">{title}</div>
                    <div className="font-semibold break-words">{val}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              <a
                href={TEL_LINK}
                className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold py-3.5 rounded-lg transition-colors">
                <Icon name="phone" className="w-4 h-4" /> Позвонить сейчас
              </a>
              <a
                href={WA_LINK}
                className="flex items-center justify-center gap-2 border border-slate-300 hover:border-brand hover:text-brand font-semibold py-3.5 rounded-lg transition-colors">
                <Icon name="chat" className="w-4 h-4" /> Написать в WhatsApp
              </a>
            </div>

            <p className="text-slate-600 text-sm bg-surface rounded-lg p-4">
              Работаем <strong className="text-navy">24/7</strong>. Принимаем наличный и безналичный расчёт, заключаем
              договор.
            </p>
          </div>

          <form onSubmit={submit} className="bg-surface border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-bold mb-1">Быстрая заявка</h3>
            <input required className={inputCls} placeholder="Ваше имя" value={form.name} onChange={set('name')} />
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
                <option key={o}>{o}</option>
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
              className="w-full bg-brand hover:bg-brand-dark text-white font-semibold py-3.5 rounded-lg transition-colors">
              Отправить в WhatsApp
            </button>
            <p className="text-slate-500 text-xs">
              Откроется WhatsApp с готовым сообщением — останется нажать «Отправить».
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
