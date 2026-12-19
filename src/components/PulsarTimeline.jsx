import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'

const events = [
  { year: 'Август 1967', title: 'Первый след на ленте', text: 'Радиотелескоп в Кембридже записал необычный источник CP 1919. Позже Джоселин Белл распознала в данных повторяющиеся импульсы.', source: 'Кембриджский университет', href: 'https://www.cam.ac.uk/stories/journeysofdiscovery-pulsars' },
  { year: '28 ноября 1967', title: 'Сигнал с ритмом', text: 'Белл и Энтони Хьюиш зафиксировали серию импульсов с интервалом около 1,337 секунды; так был обнаружен первый радиопульсар.', source: 'Кембриджский университет', href: 'https://www.cam.ac.uk/stories/journeysofdiscovery-pulsars' },
  { year: 'Февраль 1968', title: 'Открытие опубликовано', text: 'Статья об открытии пульсирующих радиоисточников вышла в Nature, после чего другие обсерватории начали находить новые объекты.', source: 'Nature · обзор истории', href: 'https://www.nature.com/articles/547005b' },
  { year: '1974', title: 'Нобелевская премия', text: 'Премию по физике присудили Энтони Хьюишу за решающую роль в открытии пульсаров; Мартин Райлу — за радиоастрономические исследования.', source: 'Нобелевский комитет', href: 'https://www.nobelprize.org/prizes/physics/1974/summary/' },
  { year: '1993', title: 'Пульсар проверяет относительность', text: 'За открытие двойного пульсара и новые возможности проверки общей теории относительности Халс и Тейлор получили Нобелевскую премию.', source: 'Нобелевский комитет', href: 'https://www.nobelprize.org/prizes/physics/1993/summary/' },
]

export default function PulsarTimeline() {
  const reduced = useReducedMotion()
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 72%', 'end 72%'] })
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  return <section id="timeline" aria-labelledby="timeline-title" className="relative z-10 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-20">
    <div className="mx-auto max-w-7xl">
      <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: reduced ? 0 : .6 }} className="mb-12 max-w-3xl sm:mb-16">
        <p className="mb-4 flex items-center gap-3 text-[.65rem] font-medium uppercase tracking-[.28em] text-violet-200/75 sm:text-xs"><span className="h-px w-8 bg-violet-200/60" />Хроника наблюдений</p>
        <h2 id="timeline-title" className="text-4xl font-medium tracking-[-.05em] sm:text-6xl">История <span className="text-white/50">открытия пульсаров</span></h2>
      </motion.div>
      <ol ref={timelineRef} className="relative ml-2 grid gap-6 pl-7 sm:ml-5 sm:gap-8 sm:pl-12">
        <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-px overflow-visible" viewBox="0 0 1 100" preserveAspectRatio="none">
          <path d="M .5 0 V 100" fill="none" stroke="rgba(56,232,255,.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <motion.path d="M .5 0 V 100" fill="none" stroke="url(#timeline-constellation)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" style={{ pathLength: reduced ? 1 : lineProgress }} />
          <defs><linearGradient id="timeline-constellation" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#67efff" stopOpacity=".75" /><stop offset="100%" stopColor="#b89aff" stopOpacity=".8" /></linearGradient></defs>
        </svg>
        {events.map((event, index) => <motion.li key={event.year} initial={reduced ? false : { opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: reduced ? 0 : .5, delay: reduced ? 0 : index * .06 }} className="relative">
          <span aria-hidden="true" className="absolute -left-[2.13rem] top-6 z-10 size-3 rounded-full border border-cyan-100 bg-[#05050D] shadow-[0_0_8px_2px_rgba(56,232,255,.75),0_0_22px_rgba(56,232,255,.5)] sm:-left-[3.27rem]" />
          <div className="rounded-2xl border border-white/[.12] bg-white/[.045] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.045),0_12px_42px_rgba(0,0,0,.14)] backdrop-blur-md transition-colors hover:border-cyan-100/20 hover:bg-white/[.065] sm:p-6">
            <p className="font-mono text-xs tracking-[.12em] text-cyan-100/70">{event.year}</p><h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{event.title}</h3><p className="mt-3 max-w-3xl text-sm leading-7 text-white/55">{event.text}</p>
            <a href={event.href} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs text-cyan-100/70 underline decoration-cyan-100/25 underline-offset-4 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">{event.source} ↗</a>
          </div>
        </motion.li>)}
      </ol>
    </div>
  </section>
}
