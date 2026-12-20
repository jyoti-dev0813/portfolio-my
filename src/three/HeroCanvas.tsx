import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { HeroScene } from './HeroScene'

type HeroCanvasProps = {
  reducedMotion: boolean
}

export default function HeroCanvas({ reducedMotion }: HeroCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 7.2], fov: 40 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <HeroScene reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}
