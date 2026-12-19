import Hero from './components/Hero.jsx'
import Navigation from './components/Navigation.jsx'
import SpaceBackground from './components/SpaceBackground.jsx'
import PulsarAnatomy from './components/PulsarAnatomy.jsx'
import PulsarSimulator from './components/PulsarSimulator.jsx'
import PulsarGallery from './components/PulsarGallery.jsx'
import PulsarTimeline from './components/PulsarTimeline.jsx'

export default function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050D] text-white">
      <SpaceBackground />
      <Navigation />
      <Hero />
      <PulsarAnatomy />
      <PulsarSimulator />
      <PulsarGallery />
      <PulsarTimeline />
    </main>
  )
}
