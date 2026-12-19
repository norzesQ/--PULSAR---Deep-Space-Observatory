import { useCallback, useEffect, useRef } from 'react'

export function useGlassSpotlight() {
  const ref = useRef(null)

  const handlePointerMove = useCallback((event) => {
    if (event.currentTarget.dataset.isScrolling === 'true') return
    const element = event.currentTarget
    element._spotlightPointer = { x: event.clientX, y: event.clientY }
    if (element._spotlightFrame) return
    element._spotlightFrame = requestAnimationFrame(() => {
      element._spotlightFrame = 0
      if (element.dataset.isScrolling === 'true' || !element._spotlightPointer) return
      const bounds = element.getBoundingClientRect()
      element.style.setProperty('--spotlight-x', `${element._spotlightPointer.x - bounds.left}px`)
      element.style.setProperty('--spotlight-y', `${element._spotlightPointer.y - bounds.top}px`)
    })
  }, [])

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined
    let scrollTimer = 0
    const onScroll = () => {
      element.dataset.isScrolling = 'true'
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(() => {
        delete element.dataset.isScrolling
        element._spotlightPointer = null
      }, 120)
    }
    element.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      element.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(scrollTimer)
      if (element._spotlightFrame) cancelAnimationFrame(element._spotlightFrame)
    }
  }, [handlePointerMove])

  return ref
}
