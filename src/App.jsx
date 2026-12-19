import Hero from './components/Hero.jsx'
import Navigation from './components/Navigation.jsx'
import { useEffect } from 'react'
import SpaceBackground from './components/SpaceBackground.jsx'
import PulsarAnatomy from './components/PulsarAnatomy.jsx'
import PulsarSimulator from './components/PulsarSimulator.jsx'
import PulsarGallery from './components/PulsarGallery.jsx'
import PulsarTimeline from './components/PulsarTimeline.jsx'
import AiChat from './components/AiChat.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    const syncVisibility = () => document.documentElement.classList.toggle('is-document-hidden', document.hidden)
    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href^="#"]')
      if (!link || link.target === '_blank') return
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
      if (!target) return
      event.preventDefault()
      history.pushState(null, '', link.hash)
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    }
    document.addEventListener('click', onAnchorClick)
    return () => {
      document.removeEventListener('click', onAnchorClick)
      document.removeEventListener('visibilitychange', syncVisibility)
      document.documentElement.classList.remove('is-document-hidden')
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05050D] text-white">
      <SpaceBackground />
      <Navigation />
      <main>
        <Hero />
        <PulsarAnatomy />
        <PulsarSimulator />
        <PulsarGallery />
        <PulsarTimeline />
        <AiChat />
      </main>
      <Footer />
    </div>
  )
}
