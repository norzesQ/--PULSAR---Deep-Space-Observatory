import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const pulsars = [
  {
    id: 'crab',
    name: 'Крабовый пульсар',
    code: 'PSR B0531+21',
    period: '33 мс',
    distance: '≈ 6 500 св. лет',
    color: '#38E8FF',
    speed: 1.4,
    fact: 'Остаток сверхновой, вспышку которой наблюдали в 1054 году. Вращается около 30 раз в секунду и питает окружающую туманность.',
    note: '',
    sourceLabel: 'NASA / NICER',
    sourceUrl: 'https://nasa.gov'
  },
  {
    id: 'vela',
    name: 'Вела',
    code: 'PSR B0833-45',
    period: '89 мс',
    distance: '≈ 950 св. лет',
    color: '#8957FF',
    speed: 2.2,
    fact: 'Один из самых ярких пульсаров на небе в гамма-диапазоне. Известен внезапными «сбоями» (глитчами), когда скорость его вращения скачком чуть возрастает.',
    note: '',
    sourceLabel: 'ESA / Fermi',
    sourceUrl: 'https://esa.int'
  },
  {
    id: 'first',
    name: 'Первый радиопульсар',
    code: 'PSR B1919+21',
    period: '1,337 с',
    distance: '≈ 2 283 св. лет',
    color: '#FF5E7E',
    speed: 4.5,
    fact: 'Самый первый открытый пульсар (1967 год). Из-за невероятной точности импульсов его сигнал в шутку назвали LGM-1 («Маленькие зелёные человечки»).',
    note: '* Расстояние до PSR B1919+21 — оценка, зависящая от модели межзвёздной среды.',
    sourceLabel: 'University of Cambridge',
    sourceUrl: 'https://cam.ac.uk'
  },
  {
    id: 'old',
    name: 'PSR J0108-1431',
    code: 'Старый одиночный пульсар',
    period: '808 мс',
    distance: '≈ 770 св. лет',
    color: '#FFB84D',
    speed: 3.4,
    fact: 'Один из ближайших и старейших известных радиопульсаров — его возраст оценивается более чем в 160 миллионов лет, но он всё ещё излучает в радио- и рентгеновском диапазонах.',
    note: '',
    sourceLabel: 'Chandra X-ray Observatory',
    sourceUrl: 'https://harvard.edu'
  }
]

function Star({ color, speed, reduced }) {
  const e = React.createElement
  const beamGradient = `linear-gradient(180deg, transparent 0%, ${color}33 25%, ${color} 49%, ${color}99 53%, transparent 100%)`

  return e('div', {
    role: 'img',
    'aria-label': 'Схематичная визуализация пульсара с вращающимися лучами',
    style: { position: 'relative', width: '230px', height: '230px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }
  },
    e('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: '12%', borderRadius: '50%', background: `radial-gradient(circle, ${color}55 0%, transparent 72%)`, filter: 'blur(20px)', pointerEvents: 'none' } }),
    e('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: '8%', borderRadius: '50%', border: '1px solid rgba(255, 255, 255, 0.12)' } }),
    e('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: '24%', borderRadius: '50%', border: `1px dashed ${color}55` } }),
    e(motion.div, {
      'aria-hidden': 'true',
      style: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },
      animate: reduced ? undefined : { rotate: 360 },
      transition: { duration: speed, repeat: Infinity, ease: 'linear' }
    },
      e('div', { style: { width: '28px', height: '216px', borderRadius: '999px', background: beamGradient, opacity: 0.85, filter: 'blur(6px)' } }),
      e('div', { style: { position: 'absolute', width: '2px', height: '204px', background: `linear-gradient(180deg, transparent, #ffffff, ${color}, #ffffff, transparent)`, boxShadow: `0 0 14px ${color}` } })
    ),
    e('div', {
      'aria-hidden': 'true',
      style: { position: 'relative', zIndex: 2, width: '54px', height: '54px', borderRadius: '50%', border: '1px solid rgba(255, 255, 255, 0.75)', background: `radial-gradient(circle at 34% 30%, #ffffff 0%, ${color} 45%, #17152d 100%)`, boxShadow: `0 0 24px 6px ${color}99, 0 0 65px 14px ${color}55` }
    })
  )
}

export default function PulsarGallery() {
  const e = React.createElement
  const [selectedId, setSelectedId] = useState(pulsars[0].id)
  const reduced = useReducedMotion()
  const active = pulsars.find((item) => item.id === selectedId) ?? pulsars[0]

  const metricBoxStyle = { padding: '0.9rem 1rem', borderRadius: '0.85rem', background: 'rgba(10, 13, 28, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)' }
  const metricLabelStyle = { fontSize: '0.7rem', color: '#8C95B8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }

  return e('section', { id: 'gallery', 'aria-labelledby': 'gallery-title', className: 'relative z-10 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-20' },
    e('div', { className: 'mx-auto max-w-7xl' },
      e('div', { className: 'mb-10 max-w-3xl sm:mb-14' },
        e('p', { className: 'eyebrow', style: { color: '#38E8FF', letterSpacing: '0.14em', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.5rem' } }, '— КАТАЛОГ НАБЛЮДЕНИЙ'),
        e('h2', { id: 'gallery-title', className: 'text-4xl font-medium tracking-[-.05em] text-white sm:text-6xl' }, 'Галерея ', e('span', { className: 'text-white/50' }, 'космических маяков')),
        e('p', { style: { color: '#9BA3C2', marginTop: '0.5rem', maxWidth: '42rem' } }, 'Выберите пульсар, чтобы увидеть его характеристики и условную модель свечения.')
      ),
      e('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' } },
        pulsars.map((item) => {
          const isSelected = item.id === active.id
          return e('button', {
            key: item.id,
            type: 'button',
            onClick: () => setSelectedId(item.id),
            'aria-pressed': isSelected,
            className: 'group rounded-2xl text-left outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-200',
            style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1.1rem 1.35rem', borderRadius: '1rem', background: isSelected ? 'rgba(28, 34, 68, 0.8)' : 'rgba(16, 20, 42, 0.55)', border: isSelected ? `1px solid ${item.color}` : '1px solid rgba(255, 255, 255, 0.1)', boxShadow: isSelected ? `0 0 24px ${item.color}25` : 'none', color: '#F1F4FF', cursor: 'pointer', textAlign: 'left', transition: 'background-color .2s ease, border-color .2s ease, box-shadow .2s ease' }
          },
            e('div', null,
              e('div', { style: { fontWeight: 600, fontSize: '1rem', marginBottom: '0.2rem' } }, item.name),
              e('div', { style: { fontSize: '0.78rem', color: '#8C95B8', fontFamily: 'monospace' } }, item.code)
            ),
            e('span', { 'aria-hidden': 'true', style: { width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}`, flexShrink: 0 } })
          )
        })
      ),
      e('div', { style: { position: 'relative', overflow: 'hidden', borderRadius: '1.5rem', background: 'rgba(18, 22, 46, 0.65)', border: '1px solid rgba(255, 255, 255, 0.12)', padding: '2.25rem', backdropFilter: 'blur(16px)' } },
        e('div', { 'aria-hidden': 'true', style: { position: 'absolute', top: '-20%', left: '-10%', width: '420px', height: '420px', borderRadius: '50%', background: `radial-gradient(circle, ${active.color}28 0%, transparent 70%)`, pointerEvents: 'none', zIndex: 0 } }),
        e('div', { style: { position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2.5rem', alignItems: 'center' } },
          e('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' } },
            e(Star, { color: active.color, speed: active.speed, reduced }),
            e('span', { style: { fontSize: '0.75rem', color: '#8C95B8', textAlign: 'center' } }, 'Схема пульсара · Луч вращается вместе с нейтронной звездой')
          ),
          e('div', null,
            e('div', { style: { fontSize: '0.8rem', color: active.color, fontFamily: 'monospace', marginBottom: '0.35rem' } }, active.code),
            e('h3', { style: { fontSize: '1.85rem', fontWeight: 700, color: '#F1F4FF', margin: '0 0 1.25rem 0' } }, active.name),
            e('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem', marginBottom: '1.25rem' } },
              e('div', { style: metricBoxStyle },
                e('div', { style: metricLabelStyle }, 'ПЕРИОД ВРАЩЕНИЯ'),
                e('div', { style: { fontSize: '1.15rem', fontWeight: 700, color: '#F1F4FF' } }, active.period)
              ),
              e('div', { style: metricBoxStyle },
                e('div', { style: metricLabelStyle }, 'РАССТОЯНИЕ'),
                e('div', { style: { fontSize: '1.15rem', fontWeight: 700, color: '#F1F4FF' } }, active.distance)
              )
            ),
            e('p', { style: { color: '#D0D6EC', lineHeight: 1.6, margin: '0 0 1rem 0' } }, active.fact),
            active.note ? e('p', { style: { fontSize: '0.78rem', color: '#8C95B8', margin: '0 0 1rem 0' } }, active.note) : null,
            e('a', { href: active.sourceUrl, target: '_blank', rel: 'noreferrer', style: { display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: active.color, textDecoration: 'none', fontWeight: 500 } }, `Источник: ${active.sourceLabel} ↗`)
          )
        )
      )
    )
  )
}
