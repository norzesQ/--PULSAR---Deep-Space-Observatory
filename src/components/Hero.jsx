import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

function PulsarArtwork() {
  return (
    <div className="pulsar-scene relative aspect-square w-full max-w-[34rem]" aria-hidden="true">
      <div className="pulsar-halo absolute inset-[13%] rounded-full" />
      <div className="pulsar-corona absolute inset-[9%] rounded-full" />
      <div className="pulsar-light-ring pulsar-light-ring--one absolute inset-[15%] rounded-full" />
      <div className="pulsar-light-ring pulsar-light-ring--two absolute inset-[24%] rounded-full" />
      <div className="pulsar-orbital-halo absolute inset-[5%] rounded-full" />
      <div className="pulsar-beam pulsar-beam--one absolute left-1/2 top-1/2 h-[118%] w-[13%] -translate-x-1/2 -translate-y-1/2" />
      <div className="pulsar-beam pulsar-beam--two absolute left-1/2 top-1/2 h-[118%] w-[13%] -translate-x-1/2 -translate-y-1/2" />
      <div className="pulsar-orbit absolute inset-[19%] rounded-full border border-[#38E8FF]/10" />
      <div className="pulsar-orbit pulsar-orbit--inner absolute inset-[31%] rounded-full border border-[#8957FF]/20" />
      <div className="pulsar-orbit pulsar-orbit--ellipse absolute inset-[16%] rounded-[50%] border border-[#38E8FF]/20" />
      <div className="pulsar-orbit pulsar-orbit--ellipse pulsar-orbit--ellipse-two absolute inset-[23%] rounded-[50%] border border-[#8957FF]/25" />
      <div className="pulsar-core absolute left-1/2 top-1/2 size-[23%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="pulsar-spectral-scan pointer-events-none absolute inset-[5%] overflow-hidden rounded-full" />
      <div className="absolute left-[27%] top-[29%] size-1 rounded-full bg-[#38E8FF] shadow-[0_0_12px_#38E8FF]" />
      <div className="absolute bottom-[25%] right-[24%] size-1.5 rounded-full bg-white shadow-[0_0_12px_#8957FF]" />
      <div className="absolute right-[19%] top-[39%] size-1 rounded-full bg-[#38E8FF]/80" />
      <div className="absolute bottom-[31%] left-[18%] size-1 rounded-full bg-white/70" />
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const initial = reduceMotion ? false : { opacity: 0, y: 22 }
  const revealTransition = (duration, delay) => ({
    duration: reduceMotion ? 0 : duration,
    delay: reduceMotion ? 0 : delay,
    ease: 'easeOut',
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="top" aria-labelledby="hero-title" className="relative z-10 flex min-h-[calc(100svh-4rem)] items-center px-6 pb-12 pt-28 sm:px-10 lg:min-h-screen lg:px-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-3 lg:grid-cols-[0.92fr_1.08fr] lg:gap-2">
        <div className="relative z-10 max-w-2xl">
          <motion.p
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.6, 0.08)}
            className="mb-6 flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-[#38E8FF]/75 sm:text-xs"
          >
            <span className="h-px w-8 bg-[#38E8FF]/60" />
            Сигнал из глубин Вселенной
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.7, 0.18)}
            className="max-w-[13ch] text-[clamp(2.9rem,8vw,6.6rem)] font-medium leading-[0.98] tracking-[-0.065em]"
          >
            Сигналы из <span className="text-white/55">глубин</span> космоса
          </motion.h1>
          <motion.p
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.7, 0.3)}
            className="mt-7 max-w-lg text-sm leading-7 text-white/60 sm:text-base sm:leading-8"
          >
            Пульсары — сверхплотные остатки звёзд, чьи радиолучи вращаются вместе с ними. Когда луч пересекает Землю, мы улавливаем точный ритм далёкого космического маяка.
          </motion.p>
          <motion.a
            initial={initial}
            animate={{ opacity: 1, y: 0 }}
            transition={revealTransition(0.7, 0.42)}
            href="#explore"
            className="group mt-9 inline-flex min-h-12 items-center gap-4 rounded-full border border-[#38E8FF]/35 bg-[#38E8FF]/[0.09] px-5 py-3 text-sm text-[#D8FCFF] shadow-[0_0_34px_rgba(56,232,255,0.08)] transition duration-300 hover:border-[#38E8FF]/70 hover:bg-[#38E8FF]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF]"
          >
            Исследовать пульсары
            <span aria-hidden="true" className="text-[#38E8FF] transition-transform group-hover:translate-x-1">↗</span>
          </motion.a>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={revealTransition(1, 0.15)}
          className="-my-1 mx-auto w-[min(94vw,30rem)] lg:-mr-4 lg:my-0 lg:w-full lg:max-w-[42rem]"
        >
          <PulsarArtwork />
          <div className="relative z-10 mx-auto -mt-2 flex w-fit flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3 lg:-mt-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={revealTransition(0.7, 0.65)}
              className="flex items-center gap-2.5 rounded-lg border border-[#38E8FF]/20 bg-[#090D19]/90 px-3 py-2 font-mono text-xs text-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              <span className="relative flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#38E8FF]/50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-[#38E8FF] shadow-[0_0_10px_#38E8FF]" />
              </span>
              <span>PERIOD: <span className="text-[#D8FCFF]">1.337 s</span></span>
            </motion.div>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={revealTransition(0.7, 0.78)}
              className="rounded-lg border border-[#8957FF]/25 bg-[#0B0A19]/90 px-3 py-2 font-mono text-xs text-white/65 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
            >
              MAGNETIC FIELD: <span className="text-white/85">10¹² G</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-6 hidden items-center gap-3 text-[0.58rem] tracking-[0.2em] text-white/30 sm:flex sm:left-10 lg:left-20">
        <span className="h-px w-8 bg-white/20" />
        DEEP SPACE / 001
      </div>
    </section>
  )
}
