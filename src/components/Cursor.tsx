import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function Cursor() {
  const reduced = usePrefersReducedMotion()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (event: PointerEvent) => {
      const x = `${event.clientX}px`
      const y = `${event.clientY}px`
      if (dot.current) {
        dot.current.style.left = x
        dot.current.style.top = y
      }
      if (ring.current) {
        ring.current.style.left = x
        ring.current.style.top = y
      }
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null
      const interactive = Boolean(target?.closest('a, button, input, textarea, [data-cursor="hover"]'))
      ring.current?.classList.toggle('is-active', interactive)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <>
      <div ref={dot} className="cursor-dot hidden md:block" />
      <div ref={ring} className="cursor-ring hidden md:block" />
    </>
  )
}
