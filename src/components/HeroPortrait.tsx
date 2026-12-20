import { useEffect, useRef } from 'react'
import { SITE } from '../data/site'

type HeroPortraitProps = {
  reducedMotion: boolean
}

export function HeroPortrait({ reducedMotion }: HeroPortraitProps) {
  const frame = useRef<HTMLDivElement>(null)
  const current = useRef({ x: 0, y: 0, scroll: 0 })
  const target = useRef({ x: 0, y: 0, scroll: 0 })

  useEffect(() => {
    if (reducedMotion) return

    const onPointer = (event: PointerEvent) => {
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const onScroll = () => {
      target.current.scroll = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1))
    }

    let raf = 0
    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08
      current.current.y += (target.current.y - current.current.y) * 0.08
      current.current.scroll += (target.current.scroll - current.current.scroll) * 0.1

      const node = frame.current
      if (node) {
        const { x, y, scroll } = current.current
        node.style.transform = [
          'perspective(1200px)',
          `rotateY(${x * 16}deg)`,
          `rotateX(${-y * 11}deg)`,
          `translate3d(${x * 22}px, ${scroll * 48}px, 0)`,
          `scale(${1 + scroll * 0.16})`,
        ].join(' ')
      }

      raf = window.requestAnimationFrame(tick)
    }

    onScroll()
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    raf = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(raf)
    }
  }, [reducedMotion])

  return (
    <div className="relative z-[2] mx-auto mt-24 h-[38vh] w-[min(72vw,280px)] md:pointer-events-none md:absolute md:inset-y-0 md:right-0 md:mt-0 md:flex md:h-auto md:w-[58%] md:items-center md:justify-end md:pr-6 lg:pr-10">
      <div
        ref={frame}
        className="relative h-full w-full origin-center will-change-transform md:h-[78vh] md:w-[min(42vw,520px)] md:origin-bottom"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute -inset-6 rounded-[2.4rem] bg-[radial-gradient(circle_at_50%_30%,rgba(255,106,61,0.28),transparent_62%)] blur-2xl" />
        <div className="orbit-ring orbit-ring-a" />
        <div className="orbit-ring orbit-ring-b" />
        <img
          src={SITE.portraitFacePath}
          alt={SITE.portraitAlt}
          className="relative h-full w-full rounded-[2rem] object-cover object-[center_18%] shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[linear-gradient(180deg,rgba(18,12,10,0.08)_0%,transparent_28%,rgba(18,12,10,0.62)_100%)]" />
      </div>
    </div>
  )
}
