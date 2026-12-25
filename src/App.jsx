import { ThemeProvider } from './context/ThemeContext'
import BackgroundEffects from './components/BackgroundEffects'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'

// Toggle seasonal snow on/off (Glow Grid stays active either way)
const ENABLE_WINTER_SNOW = true

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0c0c0c] text-[#111111] dark:text-[#ededed] transition-colors duration-200 relative">
        <BackgroundEffects enableSnow={ENABLE_WINTER_SNOW} />
        <main className="relative z-10 max-w-2xl mx-auto px-6 py-12 sm:py-16">
          <Hero />
          <Experience />
          <Projects />
          <Footer />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
