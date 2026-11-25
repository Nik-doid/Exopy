import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, MeshTransmissionMaterial, RoundedBox } from '@react-three/drei'
import { useRef } from 'react'
import type * as THREE from 'three'

function Cube({ position, size, speed }: { position: [number, number, number]; size: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null!)
  useFrame((_, dt) => { ref.current.rotation.x += dt * speed; ref.current.rotation.y += dt * speed * 1.3 })
  return (
    <Float speed={1.5} floatIntensity={1.2} rotationIntensity={0.4}>
      <RoundedBox ref={ref} args={[size, size, size]} radius={size * 0.14} smoothness={6} position={position}>
        <MeshTransmissionMaterial
          samples={4} resolution={256} thickness={size * 0.8} roughness={0.08} chromaticAberration={0.05}
          ior={1.5} color="#7fe08c" attenuationColor="#2bbf3f" attenuationDistance={0.6} backside
        />
      </RoundedBox>
    </Float>
  )
}

/** Two green glass cubes floating over the products panel (lazy, only mounted when on screen). */
export default function GlassCubes() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 35 }} gl={{ alpha: true, antialias: true }} aria-hidden="true">
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer intensity={2} color="#49d257" position={[-5, 0, 0]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer intensity={2} position={[5, 0, 2]} rotation-y={-Math.PI / 2} scale={[2, 8, 1]} />
      </Environment>
      <Cube position={[1.6, 1.3, 0]} size={0.8} speed={0.25} />
      <Cube position={[-0.9, -1.5, 0.5]} size={0.5} speed={-0.35} />
    </Canvas>
  )
}
