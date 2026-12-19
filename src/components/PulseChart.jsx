export default function PulseChart({ phase, reducedMotion }) {
  const markerX = 12 + phase * 276
  return (
    <div className="rounded-xl border border-white/[.08] bg-[#050711]/65 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-xs font-medium text-white/75 sm:text-sm">Радиосигнал</h3>
        <span className="font-mono text-[.58rem] tracking-[.14em] text-cyan-100/55">УСЛОВНЫЙ ПРОФИЛЬ</span>
      </div>
      <svg viewBox="0 0 300 88" preserveAspectRatio="none" className="h-36 w-full overflow-visible sm:h-44 lg:h-52" role="img" aria-label="График импульсов с текущим положением луча">
        <path d="M0 67H300M0 44H300" stroke="white" strokeOpacity=".08" />
        <path d="M0 61h48l6-3 5 6 6-4 5 1 5-23 6 48 7-29 7 4h47l6-3 5 6 6-4 5 1 5-23 6 48 7-29 7 4h71" fill="none" stroke="#38e8ff" strokeWidth="1.7" strokeLinejoin="round" />
        {!reducedMotion && <line x1={markerX} x2={markerX} y1="10" y2="76" stroke="#d8fcff" strokeOpacity=".75" strokeWidth="1" />}
        {!reducedMotion && <circle cx={markerX} cy="14" r="3" fill="#38e8ff" />}
      </svg>
      <p className="mt-1 text-[.68rem] leading-5 text-white/40">Каждый проход луча через условного наблюдателя отмечается импульсом.</p>
    </div>
  )
}
