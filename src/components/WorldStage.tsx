import { lazy, Suspense, useEffect, useState } from 'react'
import { HeroFallback } from './HeroFallback'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useWebGL } from '../hooks/useWebGL'

const WorldCanvas = lazy(() => import('../three/WorldCanvas'))

export function WorldStage() {
  const reduced = usePrefersReducedMotion()
  const webgl = useWebGL()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 60)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      {webgl && ready ? (
        <Suspense fallback={<HeroFallback />}>
          <WorldCanvas reducedMotion={reduced} />
        </Suspense>
      ) : (
        <HeroFallback />
      )}
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,10,18,0.86)_0%,rgba(12,10,18,0.58)_42%,rgba(12,10,18,0.16)_72%,rgba(12,10,18,0.4)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,transparent_0%,rgba(12,10,18,0.1)_48%,rgba(12,10,18,0.52)_100%)]" />
    </div>
  )
}
