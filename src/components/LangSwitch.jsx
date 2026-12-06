import { useLang } from '../i18n'

const options = [
  ['ru', 'RU'],
  ['ky', 'KY'],
]

export default function LangSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div role="group" aria-label={t.common.langLabel} className="flex border border-slate-300 rounded-lg overflow-hidden text-xs font-bold">
      {options.map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-2.5 py-1.5 transition-colors ${
            lang === code ? 'bg-navy text-white' : 'bg-white text-slate-600 hover:text-brand'
          }`}>
          {label}
        </button>
      ))}
    </div>
  )
}
