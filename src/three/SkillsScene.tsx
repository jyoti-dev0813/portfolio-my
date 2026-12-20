import { Float, Sparkles, Stars } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'

const ORBS = [
  { color: '#e8c872', position: [-1.6, 0.4, 0] as [number, number, number], scale: 0.42 },
  { color: '#8b7cff', position: [-0.5, -0.35, 0.4] as [number, number, number], scale: 0.34 },
  { color: '#7dd3fc', position: [0.55, 0.45, -0.2] as [number, number, number], scale: 0.38 },
  { color: '#f0abfc', position: [1.55, -0.15, 0.2] as [number, number, number], scale: 0.3 },
  { color: '#86efac', position: [0.1, 0.85, 0.5] as [number, number, number], scale: 0.24 },
]

function Orb({ color, position, scale }: (typeof ORBS)[number]) {
  const mesh = useRef<Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.4
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
  })

  return (
    <Float speed={1.3} floatIntensity={0.7} rotationIntensity={0.35}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.55} roughness={0.22} />
      </mesh>
    </Float>
  )
}

function SkillRig({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.y = state.pointer.x * 0.35
    group.current.rotation.x = -state.pointer.y * 0.18
  })

  return (
    <group ref={group}>
      {ORBS.map((orb) => (
        <Orb key={orb.color} {...orb} />
      ))}
      <mesh rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.015, 12, 100]} />
        <meshStandardMaterial color="#e8c872" emissive="#e8c872" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}

export default function SkillsScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0.1, 5.2], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <pointLight position={[2, 2, 3]} intensity={18} color="#e8c872" />
      <pointLight position={[-2, -1, 2]} intensity={14} color="#8b7cff" />
      <Stars radius={30} depth={20} count={reducedMotion ? 200 : 500} factor={2.4} fade speed={reducedMotion ? 0 : 0.3} />
      <Sparkles count={reducedMotion ? 10 : 28} scale={6} size={2.4} speed={reducedMotion ? 0 : 0.35} color="#e8c872" />
      <SkillRig reducedMotion={reducedMotion} />
    </Canvas>
  )
}
