import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Intro() {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (reduced) {
      setVisible(false)
      return
    }

    const leave = window.setTimeout(() => setLeaving(true), 1600)
    const hide = window.setTimeout(() => setVisible(false), 2300)
    return () => {
      window.clearTimeout(leave)
      window.clearTimeout(hide)
    }
  }, [reduced])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[90] grid place-items-center bg-[#0c0a12] transition-opacity duration-700 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <p className="intro-kicker text-xs uppercase tracking-[0.42em] text-[var(--color-gold)]">Portfolio</p>
        <h1 className="intro-name mt-4 font-display text-5xl text-[var(--color-cream)] sm:text-7xl">{SITE.name}</h1>
        <div className="intro-line mx-auto mt-6 h-px w-40 bg-[var(--color-gold)]" />
      </div>
    </div>
  )
}
