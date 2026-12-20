import { Environment, Float } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import type { Mesh } from 'three'

function PortraitCrystal() {
  const mesh = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * 0.35
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12
  })

  return (
    <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.2}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#f0d78a"
          roughness={0.16}
          metalness={0.7}
          emissive="#6d5cff"
          emissiveIntensity={0.28}
        />
      </mesh>
      <mesh rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[1.7, 0.02, 12, 80]} />
        <meshStandardMaterial color="#e8c872" emissive="#e8c872" emissiveIntensity={0.7} />
      </mesh>
    </Float>
  )
}

export default function AboutScene() {
  return (
    <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 4.4], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 3]} intensity={20} color="#e8c872" />
      <pointLight position={[-2, -1, 2]} intensity={16} color="#8b7cff" />
      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>
      <PortraitCrystal />
    </Canvas>
  )
}
