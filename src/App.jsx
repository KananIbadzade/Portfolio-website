import { ThemeProvider } from './context/ThemeContext'
import BackgroundEffects from './components/BackgroundEffects'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0c0c0c] text-black dark:text-[#ededed] transition-colors duration-200 relative">
        <BackgroundEffects />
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
