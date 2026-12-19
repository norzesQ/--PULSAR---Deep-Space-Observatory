import { useEffect, useState } from 'react'

export function usePulsarPhase(periodMs, paused, reducedMotion) {
  const [phase, setPhase] = useState(0)
  const displayPeriod = Math.max(periodMs, 1000)

  useEffect(() => {
    if (paused || reducedMotion) return undefined
    let frameId
    let previousTime
    let elapsed = phase * displayPeriod
    const tick = (time) => {
      if (previousTime !== undefined) elapsed += time - previousTime
      previousTime = time
      setPhase((elapsed % displayPeriod) / displayPeriod)
      frameId = requestAnimationFrame(tick)
    }
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [displayPeriod, paused, reducedMotion])

  return phase
}
