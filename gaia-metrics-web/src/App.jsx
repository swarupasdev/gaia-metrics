import Hero from './sections/hero/Hero'
import AboutExperience from './sections/about/AboutExperience'
import ServicesExperience from './sections/services/ServicesExperience'

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white">

      <main className="relative z-10">
        <Hero />

        <AboutExperience />

        <ServicesExperience />
      </main>

    </div>
  )
}

export default App