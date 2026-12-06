import { useState } from 'react'
import { PHONE, TEL_LINK, WA_LINK, TG_LINK, TG_HANDLE, INSTA, INSTA_HANDLE, ADDRESS_LINK } from '../data'
import { useLang } from '../i18n'
import Icon from './Icon'

const inputCls =
  'w-full bg-white border border-slate-300 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none rounded-lg px-4 py-3 placeholder-slate-400'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const f = c.form
  const [form, setForm] = useState({ name: '', phone: '', service: 0, comment: '' })
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  const contactItems = [
    { icon: 'phone', title: c.phone, val: PHONE, href: TEL_LINK },
    { icon: 'chat', title: 'WhatsApp', val: PHONE, href: WA_LINK },
    { icon: 'send', title: 'Telegram', val: TG_HANDLE, href: TG_LINK },
    { icon: 'instagram', title: 'Instagram', val: INSTA_HANDLE, href: INSTA },
    { icon: 'pin', title: c.address, val: c.addressValue, href: ADDRESS_LINK, wide: true },
  ]

  // Заявка уходит в WhatsApp с готовым текстом на выбранном языке
  const submit = e => {
    e.preventDefault()
    const text = [
      f.msgHello,
      `${f.msgName}: ${form.name}`,
      `${f.msgPhone}: ${form.phone}`,
      `${f.msgService}: ${f.options[form.service]}`,
      form.comment && `${f.msgComment}: ${form.comment}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`${WA_LINK}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="py-16 lg:py-20 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">{c.title}</h2>
          <p className="text-slate-600 mt-3">{c.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {contactItems.map(({ icon, title, val, href, wide }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-start gap-3 border border-slate-200 hover:border-brand rounded-xl p-4 transition-colors ${
                    wide ? 'sm:col-span-2' : ''
                  }`}>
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
                <Icon name="phone" className="w-4 h-4" /> {c.callNow}
              </a>
              <a
                href={WA_LINK}
                className="flex items-center justify-center gap-2 border border-slate-300 hover:border-brand hover:text-brand font-semibold py-3.5 rounded-lg transition-colors">
                <Icon name="chat" className="w-4 h-4" /> {c.writeWa}
              </a>
            </div>

            <p className="text-slate-600 text-sm bg-surface rounded-lg p-4">
              {c.note1}
              <strong className="text-navy">{c.noteBold}</strong>
              {c.note2}
            </p>
          </div>

          <form onSubmit={submit} className="bg-surface border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-lg font-bold mb-1">{f.title}</h3>
            <input required className={inputCls} placeholder={f.name} value={form.name} onChange={set('name')} />
            <input
              required
              type="tel"
              className={inputCls}
              placeholder={f.phone}
              value={form.phone}
              onChange={set('phone')}
            />
            <select className={inputCls} value={form.service} onChange={set('service')}>
              {f.options.map((o, i) => (
                <option key={o} value={i}>
                  {o}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              className={inputCls}
              placeholder={f.comment}
              value={form.comment}
              onChange={set('comment')}
            />
            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-dark text-white font-semibold py-3.5 rounded-lg transition-colors">
              {f.submit}
            </button>
            <p className="text-slate-500 text-xs">{f.hint}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
