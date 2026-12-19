import { useEffect, useState } from 'react'

export function usePulsarPhase(periodMs, paused, reducedMotion) {
  const [phase, setPhase] = useState(0)
  const displayPeriod = Math.max(periodMs, 1000)

  useEffect(() => {
    if (paused || reducedMotion) return undefined
    let frameId
    let previousTime
    let lastPaint = 0
    let elapsed = phase * displayPeriod
    const tick = (time) => {
      if (previousTime !== undefined) elapsed += time - previousTime
      previousTime = time
      // The visual has no benefit from repainting at the display's full frame rate.
      if (time - lastPaint >= 50) {
        lastPaint = time
        setPhase((elapsed % displayPeriod) / displayPeriod)
      }
      frameId = requestAnimationFrame(tick)
    }
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [displayPeriod, paused, reducedMotion])

  return phase
}
