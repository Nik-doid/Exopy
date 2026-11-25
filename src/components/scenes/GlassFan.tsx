import { useFrame, useThree } from '@react-three/fiber'
import { MeshReflectorMaterial, MeshTransmissionMaterial, RoundedBox, useFBO } from '@react-three/drei'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { gsap, lenis, reducedMotion, ScrollTrigger } from '../../motion'
import SceneCanvas, { STILL } from './SceneCanvas'
import { StudioLights } from './StudioLights'
import { Effects } from './Effects'

const GREEN = new THREE.Color('#49d257')
const COUNT = 18
const R0 = 0.55 // inner radius where slabs start
const FLOOR_Y = -1.6
const FAN_Y = FLOOR_Y + 1.62 // lowest slab tips rest on the floor
// Sunburst sweep (degrees): from lower-left over the top to lower-right; the bottom stays open for the floor.
const FROM = 205
const TO = -42

/** Deterministic pseudo-random so the "hand-arranged" offsets are stable between renders. */
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return x - Math.floor(x)
}

const SLABS = Array.from({ length: COUNT }, (_, i) => {
  const t = i / (COUNT - 1)
  const deg = FROM + (TO - FROM) * t + (rand(i, 1) - 0.5) * 4
  return {
    angle: THREE.MathUtils.degToRad(deg),
    length: 1.35 + rand(i, 2) * 0.5,
    twist: 0.45 + rand(i, 3) * 0.3, // rotation about the slab's own long axis: turbine-blade angle, shows the slab's thickness
    pitch: 0.3 + rand(i, 5) * 0.12, // tilt out of the disc plane toward the camera: the fan forms a shallow cone
    lift: (rand(i, 4) - 0.5) * 0.12, // small depth offset
    transmissive: i % 4 === 1, // 5 of 18 use the expensive refraction material
  }
})
const START = SLABS[SLABS.length - 1].angle // closed state: all slabs stacked at the right-hand floor position

const ease = (x: number) => 1 - Math.pow(1 - THREE.MathUtils.clamp(x, 0, 1), 3)

/* ------------------------------------------------------------------ *
 * Scroll story: the fan lives in a fixed background layer and moves
 * between these poses as each section scrolls into view.
 * x/y/z position, rz spin around the core axis (accumulates down the page),
 * open = how far the slabs are fanned, opacity of the whole layer, glow of the core.
 * ------------------------------------------------------------------ */
type Pose = { x: number; y: number; z: number; rz: number; open: number; opacity: number; glow: number; floor: number }
const STORY: [string, Pose][] = [
  ['#home', { x: 2.3, y: 0, z: 0, rz: 0, open: 1, opacity: 1, glow: 1, floor: 1 }],
  ['[aria-labelledby="about-title"]', { x: -4.9, y: 0.6, z: -2.5, rz: 1.3, open: 0.7, opacity: 0.42, glow: 0.8, floor: 0 }],
  ['[aria-labelledby="services-title"]', { x: 4.9, y: -0.6, z: -2.5, rz: 2.6, open: 0.45, opacity: 0.36, glow: 0.9, floor: 0 }],
  ['[aria-labelledby="products-title"]', { x: 0, y: 0, z: -5, rz: 3.4, open: 0.2, opacity: 0, glow: 0.6, floor: 0 }],
  ['[aria-labelledby="projects-title"]', { x: -4.9, y: 0.4, z: -2.5, rz: 4.4, open: 0.85, opacity: 0.36, glow: 0.9, floor: 0 }],
  ['[aria-labelledby="process-title"]', { x: 4.7, y: -0.4, z: -2, rz: 5.6, open: 1, opacity: 0.45, glow: 1.3, floor: 0 }],
  ['[aria-labelledby="why-title"]', { x: 0, y: -1.5, z: -1.6, rz: 6.8, open: 1, opacity: 0.42, glow: 1.2, floor: 0 }],
  ['[aria-labelledby="tech-title"]', { x: -4.9, y: 0.3, z: -2.5, rz: 8, open: 0.6, opacity: 0.34, glow: 0.9, floor: 0 }],
  ['[aria-labelledby="faq-title"]', { x: 4.9, y: -0.5, z: -2.5, rz: 9, open: 0.5, opacity: 0.3, glow: 0.9, floor: 0 }],
  ['#contact', { x: -1.2, y: -2.2, z: -1, rz: 10.4, open: 1, opacity: 0.7, glow: 1.4, floor: 0 }],
]

const KEYS = Object.keys(STORY[0][1]) as (keyof Pose)[]

/**
 * Target pose as a pure function of scroll position: between two sections the pose interpolates from the
 * previous section's pose to the next one while the next section rises from the bottom of the viewport to
 * 25% from the top. One function, so scrolling back up past several sections can never leave a stale pose.
 * The Fan damps toward this target every frame (that is the "scrub" smoothing).
 */
function useFanStory(enabled: boolean, onFloor: (on: boolean) => void, onHidden: (hidden: boolean) => void) {
  const pose = useRef<Pose>({ ...STORY[0][1] })
  useLayoutEffect(() => {
    if (!enabled) return
    let segs: { s: number; e: number; to: Pose }[] = []
    const measure = () => {
      const vh = innerHeight
      segs = STORY.slice(1).flatMap(([sel, to]) => {
        const el = document.querySelector(sel)
        if (!el) return [] // e.g. a hidden section
        const top = el.getBoundingClientRect().top + scrollY
        return [{ s: top - vh, e: top - vh * 0.25, to }]
      })
    }
    const apply = (y: number) => {
      let from = STORY[0][1]
      let out: Pose = from
      for (const seg of segs) {
        if (y <= seg.s) break
        const t = Math.min(1, (y - seg.s) / (seg.e - seg.s))
        out = { ...from }
        for (const k of KEYS) out[k] = from[k] + (seg.to[k] - from[k]) * t
        if (t < 1) break
        from = seg.to
      }
      Object.assign(pose.current, out)
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0, end: 'max',
        onRefresh: (self) => { measure(); apply(self.scroll()) },
        onUpdate: (self) => apply(self.scroll()),
      })
      // reflective floor only while the hero is on screen (saves a full scene render elsewhere)
      ScrollTrigger.create({ trigger: '#home', start: 'top top', end: 'bottom top', onLeave: () => onFloor(false), onEnterBack: () => onFloor(true) })
      // fully faded over Products (it has its own 3D scene): stop rendering there
      const products = document.querySelector('[aria-labelledby="products-title"]')
      if (products) ScrollTrigger.create({ trigger: products, start: 'top top', end: 'bottom 70%', onToggle: (s) => onHidden(s.isActive) })
    })
    requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [enabled, onFloor, onHidden])
  return pose
}

function Fan({ low, pose, layer, hidden }: { low: boolean; pose: MutableRefObject<Pose>; layer: HTMLElement | null; hidden: boolean }) {
  const root = useRef<THREE.Group>(null!)
  const arms = useRef<(THREE.Group | null)[]>([])
  const slabGroup = useRef<THREE.Group>(null!)
  const coreMat = useRef<THREE.MeshStandardMaterial>(null!)
  const open = useRef(reducedMotion() || STILL ? 1 : 0)
  const spin = useRef(0) // extra spin from scroll velocity
  const smooth = useRef<Pose>({ ...pose.current })
  const lightRef = useRef<THREE.PointLight>(null!)
  const floorObj = useRef<THREE.Object3D | null>(null)
  const { gl, scene, camera } = useThree()
  useEffect(() => { camera.lookAt(0, FAN_Y - 0.2, 0) }, [camera])

  // One shared low-res transmission buffer for all refractive slabs (instead of one render per material).
  const fbo = useFBO(384, 384)

  // Fake glass for the other slabs: transparent + strong reflections, no transmission. Physical transmission
  // would trigger three's transmission pass in every render (main, reflector, refraction pre-pass).
  const cheapGlass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#eef7f0', transparent: true, opacity: 0.16, roughness: 0.02, metalness: 0.2,
    clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 0.15, iridescenceIOR: 1.3,
    specularIntensity: 1, envMapIntensity: 2.4, emissive: GREEN, emissiveIntensity: 0.06, depthWrite: false,
  }), [])
  useEffect(() => () => cheapGlass.dispose(), [cheapGlass])

  useEffect(() => {
    if (open.current === 1) return
    const tw = gsap.to(open, { current: 1, duration: 2.2, delay: 0.2, ease: 'power2.out' })
    return () => { tw.kill() }
  }, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    // smooth the scroll-derived target (position/rotation are damped again below)
    const P = smooth.current
    for (const k of KEYS) P[k] = THREE.MathUtils.damp(P[k], pose.current[k], 5, dt)
    const o = open.current * (0.15 + 0.85 * P.open)

    // Fan opening: each slab eases from the stacked angle to its own angle, staggered.
    SLABS.forEach((s, i) => {
      const arm = arms.current[i]
      if (!arm) return
      const k = ease(o * 1.5 - (COUNT - 1 - i) * 0.028)
      arm.rotation.z = START + (s.angle - START) * k
    })

    const g = root.current
    const still = STILL || reducedMotion()
    // Idle yaw: slow swing (peak ~0.05 rad/s), plus pointer parallax clamped to ±6°.
    const idle = still ? 0 : Math.sin(t * 0.17) * 0.3
    const max = THREE.MathUtils.degToRad(6)
    const px = still ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1) * max
    const py = still ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1) * max
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.6 + idle + px, 3, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py, 3, dt)
    // Scroll story: drift between section poses; spin on the core axis, boosted by scroll speed.
    const v = still || !lenis ? 0 : THREE.MathUtils.clamp(lenis.velocity, -60, 60)
    spin.current += v * dt * 0.012
    g.position.x = THREE.MathUtils.damp(g.position.x, P.x, 4, dt)
    g.position.y = THREE.MathUtils.damp(g.position.y, FAN_Y + P.y, 4, dt)
    g.position.z = THREE.MathUtils.damp(g.position.z, P.z, 4, dt)
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, P.rz + spin.current, 5, dt)

    const pulse = still ? 0 : Math.sin(t * (Math.PI / 3)) * 0.5 // 6 s pulse
    coreMat.current.emissiveIntensity = (2.6 + pulse) * P.glow
    lightRef.current.intensity = 16 * P.glow

    // floor sinks away when leaving the hero
    floorObj.current ??= scene.getObjectByName('floor') ?? null
    if (floorObj.current) floorObj.current.position.y = FLOOR_Y - (1 - P.floor) * 4

    // fade the whole background layer (DOM opacity, written only when it changes)
    const op = hidden ? 0 : Math.round(P.opacity * 100) / 100
    if (layer && layer.style.opacity !== String(op)) layer.style.opacity = String(op)

    // Refraction pre-pass: render only what the glass should bend (core + background) into the shared buffer.
    if (!low) {
      const slabs = slabGroup.current, floor = scene.getObjectByName('floor')
      slabs.visible = false; if (floor) floor.visible = false
      gl.setRenderTarget(fbo)
      gl.render(scene, camera)
      gl.setRenderTarget(null)
      slabs.visible = true; if (floor) floor.visible = true
    }
  })

  return (
    <group ref={root} position={[0, FAN_Y, 0]} scale={0.86}>
      <group ref={slabGroup}>
      {SLABS.map((s, i) => (
        <group key={i} ref={(el) => { arms.current[i] = el }}>
          <group rotation-y={-s.pitch}>
          <RoundedBox
            args={[s.length, 0.26, 0.12]} radius={0.04} smoothness={4}
            position={[R0 + s.length / 2, 0, s.lift]} rotation={[s.twist, 0, 0]}
            material={s.transmissive && !low ? undefined : cheapGlass}
          >
            {s.transmissive && !low && (
              <MeshTransmissionMaterial
                buffer={fbo.texture} resolution={32} samples={4} thickness={0.6} roughness={0.03} ior={1.5}
                chromaticAberration={0.06} anisotropy={0.2} distortion={0} temporalDistortion={0}
                color="#eaf5ec" attenuationColor={GREEN} attenuationDistance={0.5} clearcoat={1} envMapIntensity={2.2}
              />
            )}
          </RoundedBox>
          </group>
        </group>
      ))}
      </group>

      {/* core: bright ring + glowing disc */}
      {/* hub: dark chrome cylinder gives the core real volume */}
      <mesh rotation-x={Math.PI / 2} position={[0, 0, -0.18]}>
        <cylinderGeometry args={[0.52, 0.58, 0.42, 64]} />
        <meshPhysicalMaterial color="#0b0e0c" metalness={0.9} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <torusGeometry args={[0.42, 0.075, 32, 128]} />
        <meshStandardMaterial ref={coreMat} color="#d9ffde" emissive={GREEN} emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.02]}>
        <circleGeometry args={[0.37, 64]} />
        <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={0.9} toneMapped={false} />
      </mesh>
      <pointLight ref={lightRef} color={GREEN} intensity={16} distance={4} decay={2} position={[0, 0, 0.6]} />
    </group>
  )
}

function Floor({ low }: { low: boolean }) {
  return (
    <mesh name="floor" rotation-x={-Math.PI / 2} position={[0, FLOOR_Y, 0]}>
      <planeGeometry args={[30, 30]} />
      {low ? (
        <meshStandardMaterial color="#050605" metalness={0.8} roughness={0.35} />
      ) : (
      <MeshReflectorMaterial
        blur={[300, 100]} resolution={384} mixBlur={1} mixStrength={5} roughness={0.55} depthScale={1.1}
        minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#050605" metalness={0.6} mirror={0}
      />
      )}
    </mesh>
  )
}

/** Fixed full-screen background scene; `layer` is the fixed wrapper whose opacity the story drives. */
export default function GlassFan({ onLost, onReady, layer }: { onLost?: () => void; onReady?: () => void; layer: HTMLElement | null }) {
  const [floorOn, setFloorOn] = useState(true)
  const [hidden, setHidden] = useState(false)
  // The scroll story is driven by the visitor's own scrolling, so it stays on with reduced motion;
  // autonomous motion (idle swing, velocity spin, pointer parallax) is what reduced motion turns off.
  const pose = useFanStory(!STILL, setFloorOn, setHidden)
  // the render loop pauses while hidden, so finish the fade here instead of mid-way
  useEffect(() => { if (hidden && layer) layer.style.opacity = '0' }, [hidden, layer])
  return (
    <SceneCanvas name="hero" camera={{ position: [0, 1.1, 9.2], fov: 34 }} onLost={onLost} onReady={onReady} paused={hidden} maxDpr={1.25} opaque>
      {(low) => (
        <>
          {/* page-coloured fog dissolves the floor's far edge into the background (no horizon band) */}
          <fog attach="fog" args={['#080a09', 11, 20]} />
          <StudioLights keyLight={0.55} />
          <Fan low={low} pose={pose} layer={layer} hidden={hidden} />
          {floorOn && <Floor low={low} />}
          <Effects bloom={0.75} threshold={0.9} />
        </>
      )}
    </SceneCanvas>
  )
}
