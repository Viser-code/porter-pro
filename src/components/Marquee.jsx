const items = [
  'Портер такси',
  'Грузоперевозки',
  'Переезды',
  'Вывоз мусора',
  'Услуги грузчиков',
  'Междугородка',
  'Бишкек · Ош · Каракол · Чолпон-Ата',
]

export default function Marquee() {
  return (
    <div className="bg-brand text-white overflow-hidden py-3 select-none" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map(k => (
          <div key={k} className="flex shrink-0">
            {items.map(t => (
              <span key={`${k}-${t}`} className="flex items-center text-sm font-semibold uppercase tracking-wide">
                <span className="px-6 whitespace-nowrap">{t}</span>
                <span className="w-1.5 h-1.5 bg-white/60 rounded-full" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
