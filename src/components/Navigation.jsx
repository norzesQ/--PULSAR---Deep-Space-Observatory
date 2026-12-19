import { motion, useReducedMotion } from 'framer-motion'

const links = [
  { label: 'Обсерватория', href: '#top' },
  { label: 'Пульсары', href: '#explore' },
  { label: 'Симулятор', href: '#simulator' },
]

export default function Navigation() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }}
      className="absolute inset-x-0 top-0 z-30 px-5 pt-5 sm:px-10 sm:pt-8"
    >
      <nav
        aria-label="Главная навигация"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/[0.045] px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-6"
      >
        <a href="#top" className="flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF]">
          <span className="relative flex size-8 items-center justify-center rounded-full border border-[#38E8FF]/40 bg-[#38E8FF]/10" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#38E8FF] shadow-[0_0_14px_#38E8FF]" />
          </span>
          <span className="text-[0.7rem] font-semibold tracking-[0.24em] sm:text-xs">PULSAR</span>
          <span className="hidden border-l border-white/15 pl-3 text-[0.62rem] tracking-[0.12em] text-white/45 sm:inline">DEEP SPACE OBSERVATORY</span>
        </a>
        <div className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.68rem] text-white/60 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF] sm:text-xs"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  )
}
