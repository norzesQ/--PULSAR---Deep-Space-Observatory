import { useCallback, useEffect, useRef } from 'react'

export function useGlassSpotlight() {
  const ref = useRef(null)

  const handlePointerMove = useCallback((event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`)
  }, [])

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined
    element.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => element.removeEventListener('pointermove', handlePointerMove)
  }, [handlePointerMove])

  return ref
}
