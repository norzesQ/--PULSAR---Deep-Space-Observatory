import { motion, useReducedMotion } from 'framer-motion'
import { useGlassSpotlight } from './useGlassSpotlight.js'

function StarVisual() {
  return <div aria-hidden="true" className="relative mx-auto mt-5 size-28 rounded-full bg-[radial-gradient(circle_at_35%_30%,white_0%,#aafaff_9%,#38e8ff_25%,#8957ff_60%,transparent_72%)] shadow-[0_0_45px_rgba(56,232,255,.35),0_0_85px_rgba(137,87,255,.2)]"><span className="absolute -inset-4 rounded-full border border-cyan-200/20" /></div>
}

function FieldVisual() {
  return <svg aria-hidden="true" viewBox="0 0 240 120" className="mt-4 h-24 w-full text-violet-300/70" fill="none"><ellipse cx="120" cy="60" rx="24" ry="54" stroke="currentColor"/><ellipse cx="120" cy="60" rx="50" ry="54" stroke="currentColor"/><ellipse cx="120" cy="60" rx="78" ry="54" stroke="currentColor"/><circle cx="120" cy="60" r="8" fill="#38e8ff"/><path d="M120 60 193 15" stroke="#38e8ff" strokeDasharray="4 4"/></svg>
}

function PulseVisual() {
  return <svg aria-hidden="true" viewBox="0 0 300 76" className="mt-5 h-16 w-full" fill="none"><path d="M0 39h76l8-5 7 11 8-7 8 1 7-30 9 59 9-35 8 6h80l8-4 7 9 8-6 7 1 7-24 9 50 9-29 8 3h22" stroke="#38e8ff" strokeWidth="2"/><path d="M0 67H300" stroke="white" strokeOpacity=".15"/></svg>
}

const cards = [
  { id: 'star', number: '01', title: 'Нейтронная звезда', text: 'Остаток массивной звезды: размером с город, но с плотностью, при которой вещество сжато до состояния нейтронной звезды.', visual: StarVisual, size: 'lg:col-span-2 lg:row-span-2' },
  { id: 'spin', number: '02', title: 'Вращение', text: 'Периоды вращения простираются от секунд до миллисекунд у самых быстрых пульсаров.', size: 'lg:col-span-1' },
  { id: 'field', number: '03', title: 'Магнитное поле', text: 'Магнитная ось часто наклонена к оси вращения. Звезда уносит поле вместе с собой.', visual: FieldVisual, size: 'lg:col-span-1 lg:row-span-2' },
  { id: 'radio', number: '04', title: 'Радиоимпульсы', text: 'Узкие пучки излучения вращаются вместе со звездой. Когда пучок направлен к Земле, мы видим импульс.', visual: PulseVisual, size: 'lg:col-span-2' },
  { id: 'clock', number: '05', title: 'Природные часы', text: 'Ритм некоторых пульсаров настолько стабилен, что помогает исследовать движение и гравитацию во Вселенной.', size: 'lg:col-span-1' },
]

function AnatomyCard({ card, index, reduceMotion }) {
  const Visual = card.visual
  const spotlightRef = useGlassSpotlight()
  return <motion.article ref={spotlightRef} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduceMotion ? 0 : .55, delay: reduceMotion ? 0 : index * .07 }} className={`glass-spotlight group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[.045] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.04)] backdrop-blur-xl transition duration-300 hover:border-cyan-200/30 hover:bg-cyan-100/[.065] hover:shadow-[0_0_40px_rgba(56,232,255,.08)] sm:p-7 ${card.size}`}>
    <div className="pointer-events-none absolute -right-12 -top-16 size-40 rounded-full bg-violet-500/10 blur-3xl transition group-hover:bg-cyan-400/10" />
    <div className="relative flex h-full flex-col"><div className="mb-6 flex items-center justify-between"><span className="text-[.62rem] tracking-[.25em] text-cyan-200/70">{card.number} / PULSAR</span><span className="size-1.5 rounded-full bg-cyan-200/70 shadow-[0_0_12px_#38e8ff]" /></div><h3 className="text-xl font-medium tracking-tight sm:text-2xl">{card.title}</h3><p className="mt-3 max-w-prose text-sm leading-6 text-white/55">{card.text}</p>{Visual && <Visual />}</div>
  </motion.article>
}

export default function PulsarAnatomy() {
  const reduceMotion = useReducedMotion()
  return <section id="explore" aria-labelledby="anatomy-title" className="relative z-10 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-20"><div className="mx-auto max-w-7xl"><motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : .6 }} className="mb-10 max-w-2xl sm:mb-14"><p className="mb-4 flex items-center gap-3 text-[.65rem] font-medium uppercase tracking-[.28em] text-cyan-200/75 sm:text-xs"><span className="h-px w-8 bg-cyan-200/60" />Краткий атлас</p><h2 id="anatomy-title" className="text-4xl font-medium tracking-[-.05em] sm:text-6xl">Анатомия <span className="text-white/50">пульсара</span></h2><p className="mt-5 text-sm leading-7 text-white/55 sm:text-base">Пять деталей, из которых складывается космический маяк.</p></motion.div><div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(190px,auto)] lg:grid-cols-4"><div className="contents">{cards.map((card, index) => <AnatomyCard key={card.id} card={card} index={index} reduceMotion={reduceMotion} />)}</div></div></div></section>
}
