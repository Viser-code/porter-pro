const items = [
  'Портер такси',
  'Грузоперевозки',
  'Переезды',
  'Вывоз мусора',
  'Грузчики',
  'Междугородка',
  'Бишкек · Ош · Каракол · Чолпон-Ата',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="bg-brand text-ink-950 overflow-hidden py-3.5 select-none" aria-hidden="true">
      <div className="flex w-max animate-marquee">
        {[0, 1].map(k => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-extrabold uppercase tracking-wide text-sm">
                <span className="px-6">{t}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
