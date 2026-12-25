import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const BackgroundEffects = ({ enableSnow = true }) => {
  const { isDark } = useTheme()
  const overlayRef = useRef(null)
  const canvasRef = useRef(null)

  // Subtle Glow Grid cursor spotlight
  useEffect(() => {
    const el = overlayRef.current
    if (!el) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const handleMove = (e) => {
      el.style.setProperty('--mx', `${e.clientX}px`)
      el.style.setProperty('--my', `${e.clientY}px`)
      el.style.opacity = '1'
    }

    const handleLeave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  // Gentle seasonal snow (toggle via enableSnow prop in App.jsx)
  useEffect(() => {
    if (!enableSnow) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    const mouse = { x: -9999, y: -9999 }
    let rafId = 0

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    const handleMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const handleLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    const flakes = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.9,
      vy: Math.random() * 0.65 + 0.3,
      vx: (Math.random() - 0.5) * 0.3
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        const dx = f.x - mouse.x
        const dy = f.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < 100 && dist > 0) {
          f.x += (dx / dist) * 1.2
        }
        f.x += f.vx
        f.y += f.vy
        if (f.y > height + 5) {
          f.y = -5
          f.x = Math.random() * width
        }
        if (f.x < -5) f.x = width + 5
        if (f.x > width + 5) f.x = -5

        ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.42)' : 'rgba(100, 116, 139, 0.22)'
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      rafId = window.requestAnimationFrame(render)
    }
    render()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enableSnow, isDark])

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-line-grid opacity-65 dark:opacity-45" />
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-0 bg-grid-spotlight opacity-0 transition-opacity duration-300"
      />
      {enableSnow && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-0"
        />
      )}
    </>
  )
}

export default BackgroundEffects
