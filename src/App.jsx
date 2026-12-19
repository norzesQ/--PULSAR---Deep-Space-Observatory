import Hero from './components/Hero.jsx'
import Navigation from './components/Navigation.jsx'
import SpaceBackground from './components/SpaceBackground.jsx'

export default function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050D] text-white">
      <SpaceBackground />
      <Navigation />
      <Hero />
      <section
        id="explore"
        aria-labelledby="explore-title"
        className="relative z-10 border-t border-white/10 px-6 py-10 sm:px-10 lg:px-20"
      >
        <p id="explore-title" className="mx-auto max-w-7xl text-sm text-white/55">
          Дальше — больше о маяках Вселенной: как рождаются пульсары и что рассказывают их сигналы.
        </p>
      </section>
    </main>
  )
}
