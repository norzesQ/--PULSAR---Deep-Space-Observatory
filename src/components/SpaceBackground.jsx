import { useEffect, useRef } from 'react'

const LAYER_COUNTS = [22, 14, 9]

function makeStars(width, height, densityScale) {
  return LAYER_COUNTS.map((count, layer) => Array.from({ length: Math.max(5, Math.round(count * densityScale)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.35 + Math.random() * (layer + 0.55),
    phase: Math.random() * Math.PI * 2,
    speed: 0.45 + Math.random() * 0.75,
    alpha: 0.28 + Math.random() * 0.48,
  })))
}

function StarfieldCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarseQuery = window.matchMedia('(pointer: coarse)')
    const lowPerformance = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4
    if (lowPerformance) document.documentElement.dataset.performance = 'low'
    let width = 0
    let height = 0
    let stars = []
    let frame = 0
    let lastFrame = 0
    let elapsed = 0
    let visible = !document.hidden

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const mobile = width < 640 || coarseQuery.matches
      const ratio = Math.min(window.devicePixelRatio || 1, lowPerformance ? 0.8 : mobile ? 1 : 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      const mobileScale = lowPerformance ? 0.42 : mobile ? 0.62 : 1
      stars = makeStars(width, height, mobileScale)
      draw(0)
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)
      stars.forEach((layer, layerIndex) => {
        const depth = layerIndex + 1
        for (const star of layer) {
          const shimmer = motionQuery.matches ? 1 : 0.72 + Math.sin(time * 0.0007 * star.speed + star.phase) * 0.2
          const driftX = motionQuery.matches ? 0 : Math.sin(time * 0.00008 + star.phase) * depth * 2.2
          const driftY = motionQuery.matches ? 0 : Math.cos(time * 0.00007 + star.phase) * depth * 1.5
          context.beginPath()
          context.fillStyle = 'rgb(218, 241, 255)'
          context.globalAlpha = star.alpha * shimmer
          context.arc((star.x + driftX + width) % width, (star.y + driftY + height) % height, star.radius, 0, Math.PI * 2)
          context.fill()
        }
      })
      context.globalAlpha = 1
    }

    const animate = (time) => {
      frame = 0
      if (!visible || motionQuery.matches || lowPerformance) return
      if (lastFrame) elapsed += time - lastFrame
      lastFrame = time
      draw(elapsed)
      frame = window.requestAnimationFrame(animate)
    }

    const start = () => {
      if (frame || !visible || motionQuery.matches || lowPerformance) return
      lastFrame = 0
      frame = window.requestAnimationFrame(animate)
    }
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibilityChange = () => {
      visible = !document.hidden
      if (visible) start()
      else stop()
    }
    const onMotionChange = () => {
      stop()
      draw(elapsed)
      start()
    }

    resize()
    start()
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    motionQuery.addEventListener?.('change', onMotionChange)
    coarseQuery.addEventListener?.('change', resize)

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener?.('change', onMotionChange)
      coarseQuery.removeEventListener?.('change', resize)
      if (lowPerformance) delete document.documentElement.dataset.performance
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />
}

export default function SpaceBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_47%,rgba(75,41,151,0.15),transparent_35%),radial-gradient(ellipse_at_15%_20%,rgba(19,116,143,0.08),transparent_36%)]" />
      <StarfieldCanvas />
      <div className="absolute -right-36 top-1/4 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(137,87,255,0.07)_0%,rgba(137,87,255,0.035)_38%,transparent_72%)] sm:size-[46rem]" />
    </div>
  )
}
