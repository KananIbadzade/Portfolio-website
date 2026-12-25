import { useEffect, useRef } from 'react'

const BackgroundEffects = () => {
  const overlayRef = useRef(null)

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

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-line-grid opacity-65 dark:opacity-45" />
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-0 bg-grid-spotlight opacity-0 transition-opacity duration-300"
      />
    </>
  )
}

export default BackgroundEffects
