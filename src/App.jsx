import { ThemeProvider } from './context/ThemeContext'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#0c0c0c] text-[#111111] dark:text-[#ededed] transition-colors duration-200">
        <main className="max-w-2xl mx-auto px-6 py-14 sm:py-20">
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
