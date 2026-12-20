import { ContactShadows, Environment, Float, Sparkles, Stars } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import { Color, MathUtils } from 'three'

type HeroSceneProps = {
  reducedMotion: boolean
}

function CameraRig({ reducedMotion }: HeroSceneProps) {
  useFrame((state) => {
    const compact = state.size.width < 768
    const targetX = reducedMotion ? 0 : state.pointer.x * (compact ? 0.18 : 0.42)
    const targetY = reducedMotion ? 0.15 : 0.15 + state.pointer.y * 0.18
    state.camera.position.x = MathUtils.lerp(state.camera.position.x, targetX, 0.05)
    state.camera.position.y = MathUtils.lerp(state.camera.position.y, targetY, 0.05)
    state.camera.lookAt(compact ? 0 : 0.4, 0.05, 0)
  })
  return null
}

function Crystal() {
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * 0.32
    mesh.current.rotation.x += delta * 0.1
  })

  return (
    <mesh ref={mesh} castShadow>
      <icosahedronGeometry args={[0.72, 0]} />
      <meshStandardMaterial
        color="#f0d78a"
        roughness={0.18}
        metalness={0.72}
        emissive="#8b7cff"
        emissiveIntensity={0.35}
      />
    </mesh>
  )
}

function OrbitRing({
  radius,
  tilt,
  speed,
  color,
}: {
  radius: number
  tilt: number
  speed: number
  color: string
}) {
  const ref = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.z += delta * speed
  })

  return (
    <mesh ref={ref} rotation={[tilt, 0.4, 0]}>
      <torusGeometry args={[radius, 0.016, 16, 120]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} metalness={0.7} roughness={0.18} />
    </mesh>
  )
}

function FloatingShard({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number]
  color: string
  scale?: number
}) {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh position={position} scale={scale} castShadow>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.65} emissive={color} emissiveIntensity={0.25} />
      </mesh>
    </Float>
  )
}

function AtelierPlatform() {
  const group = useRef<Group>(null)
  const { size } = useThree()
  const compact = size.width < 768

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.16
  })

  return (
    <group ref={group} position={compact ? [0, -1.85, -1.6] : [-3.15, -1.15, -0.8]} scale={compact ? 0.55 : 0.7}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]}>
        <cylinderGeometry args={[2.25, 2.45, 0.2, 64]} />
        <meshStandardMaterial color="#16131f" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, 0]}>
        <ringGeometry args={[2.02, 2.28, 64]} />
        <meshStandardMaterial color="#e8c872" emissive="#e8c872" emissiveIntensity={0.7} metalness={0.9} roughness={0.16} />
      </mesh>
      <mesh receiveShadow position={[0, -0.16, 0]}>
        <cylinderGeometry args={[1.62, 1.78, 0.18, 48]} />
        <meshStandardMaterial color="#221c33" metalness={0.4} roughness={0.32} />
      </mesh>

      <group position={[0, 0.62, 0]}>
        <Crystal />
        <OrbitRing radius={1.22} tilt={1.15} speed={0.35} color="#e8c872" />
        <OrbitRing radius={1.5} tilt={0.55} speed={-0.22} color="#8b7cff" />
        <OrbitRing radius={1.78} tilt={1.45} speed={0.16} color="#7dd3fc" />
      </group>

      <FloatingShard position={[-1.45, 0.62, 0.55]} color="#8b7cff" />
      <FloatingShard position={[1.48, 0.92, -0.35]} color="#e8c872" scale={0.9} />
      <FloatingShard position={[0.95, 0.22, 1.2]} color="#7dd3fc" scale={0.75} />
      <FloatingShard position={[-0.95, 1.22, -0.7]} color="#f0abfc" scale={0.65} />
    </group>
  )
}

export function HeroScene({ reducedMotion }: HeroSceneProps) {
  const fogColor = useMemo(() => new Color('#05040a'), [])

  return (
    <>
      <color attach="background" args={['#05040a']} />
      <fog attach="fog" args={[fogColor, 9, 20]} />
      <ambientLight intensity={0.42} />
      <hemisphereLight args={['#c4b5fd', '#09070f', 0.45]} />
      <directionalLight
        castShadow
        position={[4.5, 6.5, 3.5]}
        intensity={1.8}
        color="#f6e7b8"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-2.5, 2.2, 3]} intensity={24} color="#8b7cff" distance={14} />
      <pointLight position={[4.2, 0.4, 2.6]} intensity={18} color="#e8c872" distance={12} />
      <spotLight position={[1.4, 5.2, 3]} angle={0.5} penumbra={0.7} intensity={22} color="#f6f1e8" />

      <Stars radius={50} depth={36} count={reducedMotion ? 900 : 2200} factor={3.4} saturation={0} fade speed={reducedMotion ? 0 : 0.45} />
      <Sparkles count={reducedMotion ? 28 : 90} scale={[12, 7, 8]} size={3} speed={reducedMotion ? 0 : 0.4} color="#e8c872" />

      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>
      <AtelierPlatform />
      <ContactShadows position={[0, -1.55, 0]} opacity={0.4} scale={12} blur={2.4} far={4} />
      <CameraRig reducedMotion={reducedMotion} />
    </>
  )
}
