import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import PulseChart from './PulseChart.jsx'
import PulsarVisualization from './PulsarVisualization.jsx'
import HolographicTelemetry from './HolographicTelemetry.jsx'
import { usePulsarAudio } from './usePulsarAudio.js'
import { usePulsarPhase } from './usePulsarPhase.js'

const DEFAULT_PERIOD = 1337
const MIN_PERIOD = 10
const MAX_PERIOD = 2000

function valueToPeriod(value) {
  return Math.round(MIN_PERIOD * (MAX_PERIOD / MIN_PERIOD) ** (value / 100))
}

function periodToValue(period) {
  return (Math.log(period / MIN_PERIOD) / Math.log(MAX_PERIOD / MIN_PERIOD)) * 100
}

export default function PulsarSimulator() {
  const reduceMotion = useReducedMotion()
  const [period, setPeriod] = useState(DEFAULT_PERIOD)
  const [paused, setPaused] = useState(false)
  const phase = usePulsarPhase(period, paused, reduceMotion)
  const { listening, toggle: toggleSound, stop: stopSound } = usePulsarAudio(phase)
  const displayPeriod = Math.max(period, 1000)
  const slowdown = displayPeriod / period

  const reset = () => {
    setPeriod(DEFAULT_PERIOD)
    setPaused(false)
    stopSound()
  }

  return (
    <section id="simulator" aria-labelledby="simulator-title" className="relative z-10 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : .6 }} className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-4 flex items-center gap-3 text-[.65rem] font-medium uppercase tracking-[.28em] text-cyan-200/75 sm:text-xs"><span className="h-px w-8 bg-cyan-200/60" />Интерактивная модель</p>
          <h2 id="simulator-title" className="text-4xl font-medium tracking-[-.05em] sm:text-6xl">Симулятор <span className="text-white/50">пульсара</span></h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">Измените период вращения и наблюдайте, как лучи формируют повторяющийся радиосигнал.</p>
        </motion.div>

        <div className="grid gap-5 rounded-3xl border border-white/10 bg-[#0b0d19]/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.05),0_24px_90px_rgba(0,0,0,.24)] backdrop-blur-[10px] sm:p-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:p-8">
          <div className="flex flex-col gap-5">
            <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-cyan-100/[.08] bg-[radial-gradient(ellipse_at_center,rgba(31,35,77,.55),rgba(6,8,19,.7)_70%)] px-4 py-2 sm:min-h-[25rem]">
              <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[.58rem] tracking-[.16em] text-white/40"><span className="size-1.5 rounded-full bg-cyan-200 shadow-[0_0_10px_#38e8ff]" />ПОЛЕ НАБЛЮДЕНИЯ</div>
              <PulsarVisualization periodMs={displayPeriod} paused={paused} reducedMotion={reduceMotion} />
            </div>
            <HolographicTelemetry period={period} phase={phase} reducedMotion={reduceMotion} />
          </div>

          <div className="flex flex-col rounded-2xl border border-white/[.07] bg-[#080914]/55 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-[.62rem] uppercase tracking-[.22em] text-white/40">Период вращения</p><p className="mt-2 font-mono text-3xl tracking-tight text-cyan-50 sm:text-4xl">{period}<span className="ml-2 text-sm text-white/45">мс</span></p></div>
              <span className="rounded-full border border-violet-300/15 bg-violet-300/[.06] px-3 py-1.5 font-mono text-[.62rem] text-violet-100/65">{(1000 / period).toFixed(2)} Гц</span>
            </div>

            <label htmlFor="pulsar-period" className="mt-8 flex justify-between text-xs text-white/65"><span>Скорость вращения</span><span className="font-mono text-cyan-100/65">{period} мс</span></label>
            <input id="pulsar-period" type="range" min="0" max="100" step="1" value={periodToValue(period)} onChange={(event) => setPeriod(valueToPeriod(Number(event.target.value)))} aria-valuetext={`Период ${period} миллисекунд`} className="pulsar-range mt-4 w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300" />
            <div className="mt-2 flex justify-between font-mono text-[.62rem] text-white/35"><span>10 мс · быстрее</span><span>2 000 мс · медленнее</span></div>

            <div className="mt-6 rounded-xl border border-white/[.07] bg-white/[.025] px-4 py-3 text-xs leading-5 text-white/55">
              <div className="flex items-center justify-between gap-3"><span>Визуальный оборот</span><span className="font-mono text-white/75">{(displayPeriod / 1000).toFixed(1)} с</span></div>
              {slowdown > 1 && <p className="mt-2 text-cyan-100/75">Масштаб времени: показ замедлен в {slowdown.toFixed(1)} раза</p>}
              {reduceMotion && <p className="mt-2 text-cyan-100/75">Сниженная анимация включена. Показана неподвижная фаза модели.</p>}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => setPaused((value) => !value)} className="min-h-12 rounded-full border border-cyan-200/25 bg-cyan-200/[.07] px-4 text-sm text-cyan-50 transition hover:border-cyan-200/50 hover:bg-cyan-200/[.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cyan-300">{paused ? 'Продолжить' : 'Пауза'}</button>
              <button type="button" onClick={toggleSound} className="min-h-12 rounded-full border border-violet-200/25 bg-violet-200/[.06] px-4 text-sm text-violet-50 transition hover:border-violet-200/50 hover:bg-violet-200/[.11] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-violet-300">{listening ? 'Выключить звук' : 'Слушать сигнал'}</button>
              <button type="button" onClick={reset} className="min-h-12 rounded-full border border-white/10 px-4 text-sm text-white/65 transition hover:border-white/25 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cyan-300 sm:col-span-2">Сбросить параметры</button>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/[.08] pt-5 text-xs leading-5 text-white/45">
              <p>Звук — озвучивание данных. Синусоидальный тон отмечает прохождение условного луча мимо наблюдателя.</p>
              <p>Схема условна и не передаёт масштаб звезды или лучей. Громкость импульсов ограничена для комфортного прослушивания.</p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <PulseChart phase={phase} reducedMotion={reduceMotion} />
          </div>
        </div>
      </div>
    </section>
  )
}
