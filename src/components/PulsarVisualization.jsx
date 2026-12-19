import { memo, useEffect, useRef } from 'react'

function PulsarVisualization({ periodMs, paused, reducedMotion }) {
  const sceneRef = useRef(null)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || !('IntersectionObserver' in window)) return undefined
    scene.classList.add('pulsar-visualization')
    const observer = new IntersectionObserver(([entry]) => {
      scene.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[27rem] items-center justify-center overflow-hidden rounded-full" role="img" aria-label="Условная модель вращающегося пульсара">
      <div className="absolute inset-[8%] rounded-full border border-cyan-100/[.08]" />
      <div className="absolute inset-[19%] rounded-full border border-violet-300/[.12]" />
      <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(56,232,255,.16),rgba(137,87,255,.07)_45%,transparent_72%)] blur-xl" />
      <div className="pulsar-rotation absolute inset-0" style={{ animationDuration: `${Math.max(periodMs, 1000)}ms`, animationPlayState: paused || reducedMotion ? 'paused' : 'running' }} aria-hidden="true">
        <div className="absolute left-1/2 top-[5%] h-[45%] w-[18%] -translate-x-1/2 origin-bottom rounded-[50%] bg-[linear-gradient(180deg,rgba(56,232,255,.02),rgba(56,232,255,.22)_65%,rgba(137,87,255,.45))] blur-md" />
        <div className="absolute bottom-[5%] left-1/2 h-[45%] w-[18%] -translate-x-1/2 origin-top rounded-[50%] bg-[linear-gradient(0deg,rgba(56,232,255,.02),rgba(56,232,255,.22)_65%,rgba(137,87,255,.45))] blur-md" />
        <div className="absolute left-1/2 top-[9%] h-[41%] w-px -translate-x-1/2 bg-gradient-to-t from-cyan-200/75 to-transparent shadow-[0_0_16px_#38e8ff]" />
        <div className="absolute bottom-[9%] left-1/2 h-[41%] w-px -translate-x-1/2 bg-gradient-to-b from-violet-200/80 to-transparent shadow-[0_0_16px_#8957ff]" />
      </div>
      <div className="relative z-10 size-[22%] rounded-full border border-white/60 bg-[radial-gradient(circle_at_34%_29%,#fff_0%,#aafaff_13%,#38e8ff_39%,#8957ff_76%,#180e38_100%)] shadow-[0_0_26px_8px_rgba(56,232,255,.5),0_0_70px_18px_rgba(137,87,255,.3)]" />
      <span className="absolute left-[22%] top-[25%] size-1 rounded-full bg-cyan-100 shadow-[0_0_12px_#38e8ff]" />
      <span className="absolute bottom-[24%] right-[21%] size-1.5 rounded-full bg-white shadow-[0_0_12px_#8957ff]" />
    </div>
  )
}

export default memo(PulsarVisualization)
