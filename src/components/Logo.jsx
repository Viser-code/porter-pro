// withImage — только в шапке; в футере показываем одно название
export default function Logo({ dark = false, withImage = true }) {
  return (
    <span className="flex items-center gap-2.5">
      {withImage && <img src="/logo.webp" alt="" className="h-9 w-auto" />}
      <span className={`font-extrabold text-xl tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>
        Porter<span className={dark ? 'text-sky-300' : 'text-brand'}>Pro</span>
      </span>
    </span>
  )
}
