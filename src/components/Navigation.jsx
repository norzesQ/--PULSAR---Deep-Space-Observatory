import { motion, useReducedMotion } from 'framer-motion'

const links = [
  { label: 'Обзор', href: '#top' },
  { label: 'Симулятор', href: '#simulator' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'История', href: '#timeline' },
  { label: 'ИИ-чат', href: '#ai-chat' },
  { label: 'Анатомия', href: '#explore' },
]

export default function Navigation() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.header initial={reduceMotion ? false : { opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }} className="absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-10 sm:pt-8">
      <nav aria-label="Главная навигация" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#090b16]/90 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.22)] backdrop-blur-[10px] sm:flex-nowrap sm:rounded-full sm:px-6">
        <a href="#top" className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF]">
          <span aria-hidden="true" className="relative flex size-8 items-center justify-center rounded-full border border-[#38E8FF]/40 bg-[#38E8FF]/10"><span className="size-2 rounded-full bg-[#38E8FF] shadow-[0_0_14px_#38E8FF]" /></span>
          <span className="text-[0.7rem] font-semibold tracking-[0.24em] sm:text-xs">PULSAR</span>
          <span className="hidden border-l border-white/15 pl-3 text-[0.62rem] tracking-[0.12em] text-white/45 sm:inline">DEEP SPACE OBSERVATORY</span>
        </a>
        <div className="flex w-full items-center justify-between gap-3 overflow-x-auto sm:w-auto sm:justify-start sm:gap-5 lg:gap-7">
          {links.map((link) => <a key={link.href} href={link.href} className="shrink-0 py-1 text-[0.68rem] text-white/60 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF] sm:text-xs">{link.label}</a>)}
        </div>
      </nav>
    </motion.header>
  )
}
