import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react'

const Hero = () => {
  const { isDark, toggleTheme } = useTheme()

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' }
  ]

  const socialLinks = [
    { label: 'Email', href: 'mailto:kananibadzade@gmail.com', icon: Mail, external: false },
    { label: 'GitHub', href: 'https://github.com/KananIbadzade', icon: Github, external: true },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kanan-ibadzade/', icon: Linkedin, external: true }
  ]

  return (
    <header id="home" className="pb-10 border-b border-neutral-200 dark:border-neutral-800">
      {/* Quiet top bar with section shortcuts + theme toggle */}
      <nav
        aria-label="Section shortcuts"
        className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-neutral-200/70 dark:border-neutral-800/70"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#111111] dark:hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-1.5 rounded-lg text-neutral-500 hover:text-[#111111] dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
        >
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </nav>

      {/* Identity + social links */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-white">
          Kanan Ibadzade
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Software Engineer at Zoox
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            className="group nav-link-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-300 hover:text-[#111111] dark:hover:text-white"
          >
            <link.icon size={13} />
            <span>{link.label}</span>
            {link.external && (
              <ArrowUpRight
                size={12}
                className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            )}
          </a>
        ))}
      </div>

      {/* Bio + Mount Shasta photo */}
      <div
        id="about"
        className="scroll-mt-10 mt-8 flex flex-col sm:flex-row sm:items-start justify-between gap-6 sm:gap-8"
      >
        <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300 flex-1">
          Software Engineering student at San José State University. Outside of engineering, I spend my free time visiting national parks, hiking, playing soccer, and reading books.
        </p>

        <figure className="w-full sm:w-56 flex-shrink-0 space-y-1.5">
          <div className="group overflow-hidden rounded-xl border border-neutral-200/80 dark:border-neutral-800 aspect-[4/3]">
            <img
              src="/images/mount-shasta.jpg"
              alt="Kanan hiking near Mount Shasta, California"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <figcaption className="font-mono-tech text-[11px] text-neutral-500 dark:text-neutral-400 text-right">
            Mount Shasta, CA
          </figcaption>
        </figure>
      </div>
    </header>
  )
}

export default Hero
