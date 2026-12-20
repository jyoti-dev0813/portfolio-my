import { useEffect, useRef } from 'react'
import { SITE } from '../data/site'

const ORBIT_ROLES = ['Developer', 'Designer', '3D', 'Marketer'] as const

type AboutIdentityProps = {
  reducedMotion: boolean
}

export function AboutIdentity({ reducedMotion }: AboutIdentityProps) {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const node = stage.current
    if (!node) return

    const onPointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      node.style.transform = `perspective(1100px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`
    }

    const reset = () => {
      node.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)'
    }

    node.addEventListener('pointermove', onPointer)
    node.addEventListener('pointerleave', reset)
    return () => {
      node.removeEventListener('pointermove', onPointer)
      node.removeEventListener('pointerleave', reset)
    }
  }, [reducedMotion])

  return (
    <div className="reveal-item panel relative min-h-[520px] overflow-hidden rounded-[2rem]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,106,61,0.22),transparent_46%),radial-gradient(circle_at_70%_78%,rgba(240,195,106,0.16),transparent_40%)]" />
      <div
        ref={stage}
        className="about-identity relative flex min-h-[520px] flex-col items-center justify-center px-6 py-10 transition-transform duration-200"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative grid h-[280px] w-full place-items-center">
          <div className="about-orbit about-orbit-a" />
          <div className="about-orbit about-orbit-b" />
          <div className="about-orbit about-orbit-c" />
          <div className="about-mark relative z-10 grid h-36 w-36 place-items-center rounded-full border border-[var(--color-gold)]/40 bg-[linear-gradient(160deg,rgba(240,195,106,0.18),rgba(255,106,61,0.14)_48%,rgba(18,12,10,0.92))] shadow-[0_0_60px_rgba(255,106,61,0.22)] sm:h-40 sm:w-40">
            <span className="font-display text-6xl tracking-[0.08em] text-[var(--color-gold)]">{SITE.initials}</span>
          </div>
        </div>

        <p className="relative z-10 mt-2 font-display text-4xl text-[var(--color-cream)]">{SITE.name}</p>
        <p className="relative z-10 mt-2 text-center text-sm text-[var(--color-mist)]">{SITE.roleLine}</p>
        <div className="relative z-10 mt-5 flex flex-wrap justify-center gap-2">
          {ORBIT_ROLES.map((role) => (
            <span key={role} className="about-role">
              {role}
            </span>
          ))}
        </div>
        <p className="relative z-10 mt-5 text-xs uppercase tracking-[0.28em] text-[var(--color-gold-soft)]">
          {SITE.location} · {SITE.experience}
        </p>
      </div>
    </div>
  )
}
