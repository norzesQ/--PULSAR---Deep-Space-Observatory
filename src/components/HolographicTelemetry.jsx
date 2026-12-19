import React, { useEffect, useRef } from 'react'

const e = React.createElement

function Gauge({ label, value, unit, color, progress, signal, reducedMotion }) {
  const ticks = Array.from({ length: 41 }, (_, index) => {
    const angle = (-220 + index * 5.5) * (Math.PI / 180)
    const major = index % 5 === 0
    const inner = major ? 34 : 36
    const outer = 39
    const x1 = 48 + Math.cos(angle) * inner
    const y1 = 48 + Math.sin(angle) * inner
    const x2 = 48 + Math.cos(angle) * outer
    const y2 = 48 + Math.sin(angle) * outer
    const lit = index / 40 <= progress
    return e('line', { key: index, x1, y1, x2, y2, stroke: lit ? color : 'rgba(190,205,255,.2)', strokeWidth: major ? 1.5 : 1, strokeLinecap: 'round', opacity: lit ? 0.65 + signal * 0.35 : 0.8 })
  })

  return e('div', {
    className: 'holographic-gauge',
    style: { '--gauge-color': color, boxShadow: `inset 0 1px rgba(255,255,255,.045), 0 0 ${8 + signal * 18}px ${color}${Math.round(20 + signal * 35).toString(16)}`, animation: reducedMotion ? 'none' : undefined },
    role: 'group',
    'aria-label': `${label}: ${value} ${unit}`
  },
    e('svg', { className: 'holographic-gauge__dial', viewBox: '0 0 96 96', 'aria-hidden': 'true' },
      e('defs', null, e('filter', { id: `telemetry-glow-${label.replace(/\W/g, '')}`, x: '-100%', y: '-100%', width: '300%', height: '300%' }, e('feGaussianBlur', { stdDeviation: '1.8', result: 'blur' }), e('feMerge', null, e('feMergeNode', { in: 'blur' }), e('feMergeNode', { in: 'SourceGraphic' })))),
      e('circle', { cx: 48, cy: 48, r: 39, fill: 'none', stroke: 'rgba(190,205,255,.13)', strokeWidth: 0.6 }),
      e('g', { filter: `url(#telemetry-glow-${label.replace(/\W/g, '')})` }, ticks),
      e('path', { d: 'M 17 69 A 36 36 0 1 1 79 69', fill: 'none', stroke: color, strokeWidth: 1, strokeDasharray: `${Math.max(1, progress * 225)} 226`, opacity: 0.35 + signal * 0.55 })
    ),
    e('div', { className: 'holographic-gauge__reading' },
      e('span', { className: 'holographic-gauge__label' }, label),
      e('span', { className: 'holographic-gauge__value' }, value),
      e('span', { className: 'holographic-gauge__unit' }, unit)
    )
  )
}

export default function HolographicTelemetry({ period, phase, reducedMotion }) {
  const telemetryRef = useRef(null)

  useEffect(() => {
    const telemetry = telemetryRef.current
    if (!telemetry || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      telemetry.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    observer.observe(telemetry)
    return () => observer.disconnect()
  }, [])

  const frequency = 1000 / period
  const signal = Math.max(0, Math.sin(phase * Math.PI * 2))
  const periodProgress = (period - 10) / (2000 - 10)
  const frequencyProgress = (frequency - 0.5) / (100 - 0.5)

  return e('section', { ref: telemetryRef, className: 'holographic-telemetry', 'aria-label': 'Holographic telemetry' },
    e(Gauge, { label: 'PERIOD', value: period, unit: 'ms', color: '#62efff', progress: periodProgress, signal, reducedMotion }),
    e(Gauge, { label: 'FREQUENCY', value: frequency.toFixed(2), unit: 'Hz', color: '#b59aff', progress: frequencyProgress, signal, reducedMotion })
  )
}
