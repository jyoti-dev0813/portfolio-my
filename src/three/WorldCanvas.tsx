import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { WorldScene } from './WorldScene'

export default function WorldCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 7.2], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <WorldScene reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  )
}
