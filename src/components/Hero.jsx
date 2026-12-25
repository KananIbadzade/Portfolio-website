import { useTheme } from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

const Hero = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header id="home" className="pb-10 border-b border-neutral-200 dark:border-neutral-800">
      <div className="flex items-start justify-between gap-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111111] dark:text-white">
            Kanan Ibadzade
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Software Engineer Intern at Zoox · San Jose, CA
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <img
            src="/images/pfp2.jpg"
            alt="Kanan Ibadzade"
            className="w-12 h-12 rounded-full object-cover object-center border border-neutral-200 dark:border-neutral-800"
          />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-neutral-500 hover:text-[#111111] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>

      <p className="mt-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
        B.S. Software Engineering student at San José State University (May 2027). Currently building perception safety-assurance pipelines and autonomy validation tools at Zoox. Previously worked on computer vision at Solakair and RF test automation at UL Solutions.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <a
          href="mailto:kananibadzade@gmail.com"
          className="text-[#111111] dark:text-white underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:decoration-[#111111] dark:hover:decoration-white transition-colors"
        >
          kananibadzade@gmail.com
        </a>
        <a
          href="https://github.com/KananIbadzade"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 dark:text-neutral-400 underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:text-[#111111] dark:hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/kanan-ibadzade/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 dark:text-neutral-400 underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-4 hover:text-[#111111] dark:hover:text-white transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </header>
  )
}

export default Hero
