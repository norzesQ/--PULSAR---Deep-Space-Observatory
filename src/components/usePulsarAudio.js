import { useCallback, useEffect, useRef, useState } from 'react'

export function usePulsarAudio(phase) {
  const contextRef = useRef(null)
  const previousSector = useRef(Math.floor(phase * 2))
  const [listening, setListening] = useState(false)

  const stop = useCallback(() => {
    const context = contextRef.current
    contextRef.current = null
    setListening(false)
    if (context && context.state !== 'closed') context.close().catch(() => {})
  }, [])

  const toggle = useCallback(async () => {
    if (contextRef.current) {
      stop()
      return
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    contextRef.current = context
    try {
      await context.resume()
      if (contextRef.current === context) setListening(true)
    } catch {
      contextRef.current = null
      if (context.state !== 'closed') context.close().catch(() => {})
    }
  }, [stop])

  useEffect(() => {
    const sector = Math.floor(phase * 2) % 2
    if (sector === previousSector.current) return
    previousSector.current = sector
    const context = contextRef.current
    if (!context || context.state !== 'running') return

    const oscillator = context.createOscillator()
    const gain = context.createGain()
    const now = context.currentTime
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(520, now)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + 0.19)
    oscillator.onended = () => {
      oscillator.disconnect()
      gain.disconnect()
    }
  }, [phase])

  useEffect(() => () => {
    const context = contextRef.current
    contextRef.current = null
    if (context && context.state !== 'closed') context.close().catch(() => {})
  }, [])

  return { listening, toggle, stop }
}
