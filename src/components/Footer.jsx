const links = [
  { label: 'Обзор', href: '#top' },
  { label: 'Анатомия', href: '#explore' },
  { label: 'Симулятор', href: '#simulator' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'История', href: '#timeline' },
  { label: 'ИИ-чат', href: '#ai-chat' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05050D]/55 px-6 py-8 sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="w-fit rounded-sm text-xs font-semibold tracking-[.22em] text-white/75 transition-colors hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
          PULSAR <span className="font-normal tracking-[.12em] text-white/40">/ DEEP SPACE OBSERVATORY</span>
        </a>
        <nav aria-label="Навигация в подвале" className="flex flex-wrap gap-x-5 gap-y-3">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="rounded-sm text-xs text-white/45 transition-colors hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-7xl text-[.68rem] text-white/30">Исследуйте сигналы далёких звёзд</p>
    </footer>
  )
}
