import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows, Environment, Float, Lightformer, MeshTransmissionMaterial, PerformanceMonitor,
} from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ScrollTrigger } from '../motion'

const GREEN = new THREE.Color('#49d257')
const STILL = typeof location !== 'undefined' && new URLSearchParams(location.search).has('still')

/** Smoked-glass torus over a glossy black core with a glowing green band inside. */
function Ring({ radius, tube, rotation, glass }: { radius: number; tube: number; rotation: [number, number, number]; glass: boolean }) {
  return (
    <group rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, tube, 128, 256]} />
        {glass ? (
          <MeshTransmissionMaterial
            samples={6} resolution={512} thickness={0.6} roughness={0.06} anisotropy={0.3}
            chromaticAberration={0.04} distortion={0.1} distortionScale={0.3} temporalDistortion={0}
            ior={1.45} color="#c9dccc" attenuationColor="#1c3a22" attenuationDistance={1.6} backside
          />
        ) : (
          <meshPhysicalMaterial color="#0b0f0c" metalness={0.4} roughness={0.08} clearcoat={1} transparent opacity={0.85} />
        )}
      </mesh>
      {/* inner black core */}
      <mesh>
        <torusGeometry args={[radius, tube * 0.5, 64, 256]} />
        <meshPhysicalMaterial color="#030403" metalness={0.8} roughness={0.15} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>
      {/* green light band sitting on the inner edge */}
      <mesh scale={[1, 1, 0.7]}>
        <torusGeometry args={[radius - tube * 0.6, tube * 0.14, 32, 256]} />
        <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={4} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Orbit({ r, rot, opacity = 0.35 }: { r: number; rot: [number, number, number]; opacity?: number }) {
  const line = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, r, r * 0.92).getPoints(200).map((p) => new THREE.Vector3(p.x, p.y, 0))
    return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: '#8fe39a', transparent: true, opacity }))
  }, [r, opacity])
  return <primitive object={line} rotation={rot} />
}

function Sculpture({ glass, scroll }: { glass: boolean; scroll: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null!)
  const { camera } = useThree()
  const camTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    const g = group.current
    const p = scroll.current // 0 at top of page, 1 when hero has scrolled out
    if (!STILL) g.rotation.y += dt * 0.1
    // scroll: rings turn, shrink slightly and drift up-left as the hero leaves
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, p * 1.2, 4, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, p * 1.6, 4, dt)
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, 1 - p * 0.25, 4, dt))
    // pointer: tilt + gentle camera parallax
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.35 + state.pointer.y * 0.2, 2.5, dt)
    camTarget.set(state.pointer.x * 0.4, state.pointer.y * 0.25, 9.5 + p * 1.5)
    camera.position.lerp(camTarget, 1 - Math.exp(-2 * dt))
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group}>
      <Float speed={STILL ? 0 : 1.3} rotationIntensity={0.3} floatIntensity={0.7}>
        <Ring radius={1.55} tube={0.36} rotation={[0.9, 0.35, 0]} glass={glass} />
        <Ring radius={1.38} tube={0.31} rotation={[-0.5, 1.2, 0.6]} glass={glass} />
      </Float>
      <Orbit r={2.75} rot={[1.35, 0.2, 0]} />
      <Orbit r={3.3} rot={[1.1, -0.5, 0.3]} opacity={0.16} />
      {([[2.5, 1.25, 0.4, 0.16], [-2.4, -1.05, 0.8, 0.22], [1.3, -2.0, -0.6, 0.11]] as const).map(([x, y, z, s], i) => (
        <Float key={i} speed={STILL ? 0 : 2} floatIntensity={1.2}>
          <mesh position={[x, y, z]}>
            <sphereGeometry args={[s, 48, 48]} />
            {i === 2 ? (
              <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={2.5} toneMapped={false} />
            ) : glass ? (
              <MeshTransmissionMaterial samples={4} resolution={256} thickness={0.3} roughness={0.02} chromaticAberration={0.06} color="#cfe9d3" />
            ) : (
              <meshPhysicalMaterial color="#0a0d0b" roughness={0.05} clearcoat={1} />
            )}
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function HeroScene() {
  const [dpr, setDpr] = useState(1.5)
  const [glass, setGlass] = useState(true)
  const [active, setActive] = useState(true)
  const scroll = useRef(0)
  const wrap = useRef<HTMLDivElement>(null)

  // Scroll progress of the hero + pause rendering while it is off screen.
  useLayoutEffect(() => {
    if (STILL) return
    const st = ScrollTrigger.create({
      trigger: '#home', start: 'top top', end: 'bottom top',
      onUpdate: (s) => { scroll.current = s.progress },
      onLeave: () => setActive(false),
      onEnterBack: () => setActive(true),
    })
    return () => st.kill()
  }, [])

  // ?still: render a clean frame and offer it as a download (used to make the static fallback image).
  useEffect(() => {
    if (!STILL) return
    const t = setTimeout(() => {
      const c = wrap.current?.querySelector('canvas')
      if (!c) return
      const a = document.createElement('a')
      a.id = 'still-download'; a.download = 'hero-still.png'; a.href = c.toDataURL('image/png'); a.textContent = 'Download still'
      Object.assign(a.style, { position: 'fixed', top: '90px', left: '20px', zIndex: '99', color: '#49d257' })
      document.body.appendChild(a)
    }, 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div ref={wrap} style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={STILL ? 2 : dpr}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [0, 0, 9.5], fov: 38 }}
        gl={{ antialias: false, alpha: !STILL, powerPreference: 'high-performance', preserveDrawingBuffer: STILL }}
        aria-hidden="true"
      >
        {STILL && <color attach="background" args={['#080a09']} />}
        <PerformanceMonitor onDecline={() => { setDpr(1); setGlass(false) }} />
        <ambientLight intensity={0.1} />
        <directionalLight position={[2, 5, 4]} intensity={1.4} />
        <pointLight position={[-3, -2, 2]} intensity={30} color="#49d257" />
        <pointLight position={[0, 1, -4]} intensity={30} color="#49d257" />
        {/* studio reflections from light panels: no HDR download */}
        <Environment resolution={512} frames={1} blur={0.6}>
          <Lightformer form="rect" intensity={2.2} position={[0, 6, -2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#49d257" position={[-6, 0, -2]} rotation-y={Math.PI / 2} scale={[10, 3, 1]} />
          <Lightformer form="rect" intensity={3} position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[1, 8, 1]} />
          <Lightformer form="ring" intensity={2} color="#49d257" position={[0, -3, 5]} scale={3} />
        </Environment>
        <Sculpture glass={glass} scroll={scroll} />
        <ContactShadows position={[0, -2.6, 0]} opacity={0.6} scale={10} blur={2.6} far={4} color="#000" />
        <EffectComposer multisampling={4}>
          <Bloom luminanceThreshold={0.6} mipmapBlur intensity={1.1} radius={0.7} />
          <Vignette offset={0.3} darkness={0.5} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
