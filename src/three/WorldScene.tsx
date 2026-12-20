import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group, Mesh } from 'three'
import { Color, DoubleSide, MathUtils } from 'three'

type WorldSceneProps = {
  reducedMotion: boolean
}

function CameraRig({ reducedMotion }: WorldSceneProps) {
  useFrame((state) => {
    const scroll = Math.min(1, window.scrollY / Math.max(window.innerHeight * 2.4, 1))
    const pointerX = reducedMotion ? 0 : state.pointer.x
    const pointerY = reducedMotion ? 0 : state.pointer.y
    state.camera.position.x = MathUtils.lerp(state.camera.position.x, pointerX * 0.18 + scroll * 0.22, 0.03)
    state.camera.position.y = MathUtils.lerp(state.camera.position.y, 0.1 + pointerY * 0.1 - scroll * 0.2, 0.03)
    state.camera.position.z = MathUtils.lerp(state.camera.position.z, 7.6 - scroll * 0.28, 0.03)
    state.camera.lookAt(0.2, 0.02, 0)
  })
  return null
}

function AuroraOrbs({ reducedMotion }: WorldSceneProps) {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const scroll = Math.min(1, window.scrollY / Math.max(window.innerHeight * 2.2, 1))
    if (!reducedMotion) {
      group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.12, 0.04)
      group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.06, 0.04)
    }
    group.current.position.x = 2.15 + scroll * 0.9
    group.current.position.y = 0.1 - scroll * 0.12
    group.current.position.z = -1.4 - scroll * 0.5
  })

  return (
    <group ref={group} position={[2.15, 0.1, -1.4]}>
      <mesh>
        <sphereGeometry args={[1.28, 64, 64]} />
        <MeshDistortMaterial
          color="#f0c36a"
          emissive="#ff6a3d"
          emissiveIntensity={0.55}
          roughness={0.12}
          metalness={0.48}
          distort={reducedMotion ? 0.16 : 0.46}
          speed={reducedMotion ? 0 : 1.35}
        />
      </mesh>
      <mesh position={[-1.55, -0.85, 0.4]} scale={0.62}>
        <sphereGeometry args={[1.1, 48, 48]} />
        <MeshDistortMaterial
          color="#ff6a3d"
          emissive="#ff6a3d"
          emissiveIntensity={0.48}
          roughness={0.16}
          metalness={0.4}
          distort={reducedMotion ? 0.14 : 0.5}
          speed={reducedMotion ? 0 : 1.05}
        />
      </mesh>
      <mesh position={[1.35, 1.05, -0.5]} scale={0.42}>
        <sphereGeometry args={[1, 40, 40]} />
        <MeshDistortMaterial
          color="#ffd7b0"
          emissive="#f0c36a"
          emissiveIntensity={0.18}
          roughness={0.2}
          metalness={0.55}
          distort={reducedMotion ? 0.08 : 0.34}
          speed={reducedMotion ? 0 : 1.3}
        />
      </mesh>
    </group>
  )
}

function WireLattice({ reducedMotion }: WorldSceneProps) {
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!mesh.current || reducedMotion) return
    mesh.current.rotation.y += delta * 0.08
    mesh.current.rotation.x += delta * 0.03
  })

  return (
    <mesh ref={mesh} position={[2.2, 0.15, -1.2]} scale={2.35}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#f0c36a" wireframe transparent opacity={0.22} />
    </mesh>
  )
}

function SilkPlane({
  position,
  rotation,
  color,
  reducedMotion,
}: {
  position: [number, number, number]
  rotation: [number, number, number]
  color: string
  reducedMotion: boolean
}) {
  const mesh = useRef<Mesh>(null)

  useFrame((state) => {
    if (!mesh.current || reducedMotion) return
    mesh.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * 0.18) * 0.08
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.22 + position[0]) * 0.08
  })

  return (
    <mesh ref={mesh} position={position} rotation={rotation}>
      <planeGeometry args={[6.4, 2.4, 24, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.16}
        transparent
        opacity={0.16}
        side={DoubleSide}
        metalness={0.4}
        roughness={0.35}
      />
    </mesh>
  )
}

function GlassShard({
  position,
  color,
  reducedMotion,
}: {
  position: [number, number, number]
  color: string
  reducedMotion: boolean
}) {
  return (
    <Float speed={reducedMotion ? 0 : 0.55} rotationIntensity={reducedMotion ? 0 : 0.22} floatIntensity={reducedMotion ? 0 : 0.35}>
      <mesh position={position} rotation={[0.4, 0.6, 0.2]}>
        <boxGeometry args={[0.72, 1.15, 0.08]} />
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.28}
          roughness={0.12}
          metalness={0.2}
          transmission={0.35}
          thickness={0.4}
        />
      </mesh>
    </Float>
  )
}

export function WorldScene({ reducedMotion }: WorldSceneProps) {
  const fog = useMemo(() => new Color('#0c0a12'), [])

  return (
    <>
      <color attach="background" args={['#0c0a12']} />
      <fog attach="fog" args={[fog, 8, 18]} />
      <ambientLight intensity={0.38} />
      <hemisphereLight args={['#ffd7b0', '#0c0a12', 0.5]} />
      <directionalLight position={[4, 6, 3]} intensity={1.7} color="#ffe2a8" />
      <pointLight position={[-3.2, 1.6, 3]} intensity={16} color="#ff6a3d" distance={16} />
      <pointLight position={[3.4, -0.2, 2.6]} intensity={16} color="#f0c36a" distance={14} />
      <spotLight position={[0, 5, 4]} angle={0.55} penumbra={0.85} intensity={14} color="#fff7ee" />

      <Sparkles count={reducedMotion ? 10 : 28} scale={[16, 9, 8]} size={2} speed={reducedMotion ? 0 : 0.12} color="#f0c36a" />

      <SilkPlane position={[-1.8, 1.4, -3.2]} rotation={[0.4, 0.2, -0.3]} color="#f0c36a" reducedMotion={reducedMotion} />
      <SilkPlane position={[2.4, -1.5, -2.8]} rotation={[-0.3, -0.4, 0.25]} color="#ff6a3d" reducedMotion={reducedMotion} />
      <SilkPlane position={[0.2, 0.2, -4.2]} rotation={[0.15, 0.5, 0.1]} color="#ffd7b0" reducedMotion={reducedMotion} />

      <AuroraOrbs reducedMotion={reducedMotion} />
      <WireLattice reducedMotion={reducedMotion} />
      <GlassShard position={[-3.1, 1.1, -1.2]} color="#f0c36a" reducedMotion={reducedMotion} />
      <GlassShard position={[3.4, -1.3, -0.6]} color="#ffd7b0" reducedMotion={reducedMotion} />
      <GlassShard position={[-2.4, -1.5, -0.8]} color="#ff6a3d" reducedMotion={reducedMotion} />

      <CameraRig reducedMotion={reducedMotion} />
    </>
  )
}
