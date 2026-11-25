import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import * as THREE from 'three'
import { reducedMotion } from '../../motion'
import SceneCanvas, { STILL } from './SceneCanvas'
import { StudioLights } from './StudioLights'
import { Effects } from './Effects'

/* ------------------------------------------------------------------ *
 * UI textures: drawn once to 2D canvases. All figures are illustrative
 * placeholders for the layout, not real product data.
 * ------------------------------------------------------------------ */
const C = {
  bg: '#0c0f0d', g: '#161b18', g2: '#1e2521', line: 'rgba(241,243,240,0.10)', silver: '#a7b0a9',
  white: '#f1f3f0', green: '#49d257', dim: '#3a423c', mute: '#5d665f',
}
const F = { head: '"Space Grotesk", sans-serif', body: 'Inter, sans-serif', mono: '"JetBrains Mono", monospace' }

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

function areaPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, pts: number[]) {
  ctx.beginPath()
  pts.forEach((v, i) => {
    const px = x + (i / (pts.length - 1)) * w
    const py = y + h - v * h
    if (i === 0) ctx.moveTo(px, py)
    else {
      const prevX = x + ((i - 1) / (pts.length - 1)) * w
      const prevY = y + h - pts[i - 1] * h
      const cx = (prevX + px) / 2
      ctx.bezierCurveTo(cx, prevY, cx, py, px, py)
    }
  })
}

function area(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, pts: number[], color: string, fill: boolean) {
  if (fill) {
    areaPath(ctx, x, y, w, h, pts)
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath()
    const g = ctx.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, 'rgba(73,210,87,0.35)'); g.addColorStop(1, 'rgba(73,210,87,0)')
    ctx.fillStyle = g; ctx.fill()
  }
  areaPath(ctx, x, y, w, h, pts)
  ctx.strokeStyle = color; ctx.lineWidth = fill ? 5 : 3; ctx.stroke()
}

const label = (ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size = 22, color = C.mute) => {
  ctx.font = `400 ${size}px ${F.mono}`; ctx.fillStyle = color; ctx.fillText(s.toUpperCase(), x, y)
}

const dashboard: Draw = (ctx, w, h) => {
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#121614'); bg.addColorStop(1, '#0a0d0b')
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
  // sidebar
  ctx.fillStyle = '#0d100e'; ctx.fillRect(0, 0, 120, h)
  ;[0, 1, 2, 3, 4].forEach((i) => {
    ctx.beginPath(); ctx.roundRect(38, 120 + i * 90, 44, 44, 12)
    ctx.strokeStyle = i === 1 ? C.green : C.dim; ctx.lineWidth = 3; ctx.stroke()
  })
  ctx.font = `600 52px ${F.head}`; ctx.fillStyle = C.white; ctx.fillText('Analytics', 180, 110)
  ctx.beginPath(); ctx.roundRect(470, 70, 120, 50, 25); ctx.fillStyle = 'rgba(73,210,87,0.16)'; ctx.fill()
  ctx.font = `500 26px ${F.mono}`; ctx.fillStyle = C.green; ctx.fillText('+24%', 492, 104)
  // main chart panel
  ctx.beginPath(); ctx.roundRect(180, 160, 900, 470, 28); ctx.fillStyle = C.g; ctx.fill()
  ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.stroke()
  label(ctx, 'Monthly activity', 220, 215)
  for (let i = 0; i < 4; i++) { ctx.fillStyle = C.line; ctx.fillRect(220, 280 + i * 85, 820, 2) }
  area(ctx, 220, 260, 820, 330, [0.2, 0.35, 0.3, 0.5, 0.42, 0.62, 0.55, 0.78, 0.7, 0.9], C.green, true)
  area(ctx, 220, 260, 820, 330, [0.1, 0.2, 0.25, 0.22, 0.35, 0.3, 0.42, 0.38, 0.45, 0.5], C.dim, false)
  // KPI tiles
  ;[['Active users', '24.8k'], ['Sessions', '61.2k']].forEach(([k, v], i) => {
    const y = 160 + i * 240
    ctx.beginPath(); ctx.roundRect(1120, y, 380, 220, 28); ctx.fillStyle = C.g; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke()
    label(ctx, k, 1160, y + 60)
    ctx.font = `600 72px ${F.head}`; ctx.fillStyle = C.white; ctx.fillText(v, 1160, y + 150)
  })
  // bars
  ctx.beginPath(); ctx.roundRect(180, 670, 900, 270, 28); ctx.fillStyle = C.g; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke()
  ;[0.4, 0.6, 0.5, 0.8, 0.65, 0.9, 0.55, 0.7, 0.45, 0.75, 0.6, 0.85].forEach((v, i) => {
    ctx.beginPath(); ctx.roundRect(230 + i * 68, 900 - v * 180, 36, v * 180, 8)
    ctx.fillStyle = i === 5 ? C.green : C.dim; ctx.fill()
  })
  // list
  ctx.beginPath(); ctx.roundRect(1120, 640, 380, 300, 28); ctx.fillStyle = C.g; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke()
  ;[0, 1, 2, 3].forEach((i) => {
    ctx.beginPath(); ctx.arc(1170, 710 + i * 60, 9, 0, 7); ctx.fillStyle = i === 0 ? C.green : C.dim; ctx.fill()
    ctx.fillStyle = i === 0 ? C.silver : C.dim; ctx.fillRect(1200, 704 + i * 60, 200 - i * 25, 12)
  })
}

const phone: Draw = (ctx, w, h) => {
  ctx.fillStyle = '#0b0e0c'; ctx.fillRect(0, 0, w, h)
  ctx.beginPath(); ctx.roundRect(w / 2 - 70, 26, 140, 34, 17); ctx.fillStyle = '#000'; ctx.fill()
  ctx.font = `600 40px ${F.head}`; ctx.fillStyle = C.white; ctx.fillText('Overview', 40, 150)
  label(ctx, 'This week', 40, 195, 20)
  const cx = w / 2, cy = 430, r = 150
  ctx.lineWidth = 30; ctx.lineCap = 'round'
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = C.g2; ctx.stroke()
  ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.72); ctx.strokeStyle = C.green; ctx.stroke()
  ctx.font = `600 84px ${F.head}`; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.fillText('72%', cx, cy + 28); ctx.textAlign = 'left'
  ;[0, 1, 2].forEach((i) => {
    const y = 660 + i * 92
    ctx.beginPath(); ctx.roundRect(40, y, w - 80, 72, 18); ctx.fillStyle = C.g; ctx.fill()
    ctx.fillStyle = C.silver; ctx.fillRect(70, y + 24, 160 - i * 30, 12)
    ctx.fillStyle = C.dim; ctx.fillRect(70, y + 44, 100, 8)
  })
  ;[0, 1, 2, 3, 4].forEach((i) => {
    ctx.beginPath(); ctx.arc(80 + i * 85, h - 70, 12, 0, 7); ctx.fillStyle = i === 2 ? C.green : C.dim; ctx.fill()
  })
}

const chartCard: Draw = (ctx, w, h) => {
  label(ctx, 'Revenue', 48, 72)
  ctx.font = `600 64px ${F.head}`; ctx.fillStyle = C.white; ctx.fillText('$12.5k', 48, 150)
  ctx.font = `500 24px ${F.mono}`; ctx.fillStyle = C.green; ctx.fillText('↑ 12.5%', 300, 150)
  area(ctx, 48, 200, w - 96, h - 250, [0.25, 0.3, 0.28, 0.45, 0.4, 0.58, 0.52, 0.7, 0.66, 0.85], C.green, true)
}

const controlsCard: Draw = (ctx, w) => {
  label(ctx, 'Automation', 48, 72)
  ;['Daily reports', 'Smart alerts', 'Auto sync'].forEach((t, i) => {
    const y = 130 + i * 92
    ctx.font = `500 30px ${F.body}`; ctx.fillStyle = i === 0 ? C.white : C.silver; ctx.fillText(t, 48, y + 34)
    const on = i === 0
    ctx.beginPath(); ctx.roundRect(w - 150, y + 6, 96, 48, 24); ctx.fillStyle = on ? C.green : C.g2; ctx.fill()
    ctx.beginPath(); ctx.arc(on ? w - 78 : w - 126, y + 30, 18, 0, 7); ctx.fillStyle = on ? '#0b0e0c' : C.mute; ctx.fill()
  })
  label(ctx, 'Sync progress', 48, 448)
  ctx.beginPath(); ctx.roundRect(48, 470, w - 96, 14, 7); ctx.fillStyle = C.g2; ctx.fill()
  ctx.beginPath(); ctx.roundRect(48, 470, (w - 96) * 0.64, 14, 7); ctx.fillStyle = C.green; ctx.fill()
}

const kpiCard: Draw = (ctx, w, h) => {
  label(ctx, 'Active users', 44, 70)
  ctx.font = `600 84px ${F.head}`; ctx.fillStyle = C.white; ctx.fillText('24.8k', 44, 170)
  area(ctx, 44, 210, w - 88, h - 250, [0.3, 0.5, 0.4, 0.6, 0.45, 0.7, 0.6, 0.9], C.silver, false)
}

type Tex = { tex: THREE.CanvasTexture; redraw: () => void }

function makeTexture(w: number, h: number, draw: Draw, blur = 0): Tex {
  const canvas = document.createElement('canvas')
  canvas.width = w; canvas.height = h
  const ctx = canvas.getContext('2d')!
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  const redraw = () => {
    ctx.clearRect(0, 0, w, h)
    if (!blur) { draw(ctx, w, h); tex.needsUpdate = true; return }
    // depth-of-field fake for back layers: draw sharp offscreen, then composite blurred
    const off = document.createElement('canvas'); off.width = w; off.height = h
    draw(off.getContext('2d')!, w, h)
    ctx.filter = `blur(${blur}px)`; ctx.drawImage(off, 0, 0); ctx.filter = 'none'
    tex.needsUpdate = true
  }
  redraw()
  return { tex, redraw }
}

/* ------------------------------------------------------------------ *
 * 3D pieces
 * ------------------------------------------------------------------ */
function edgeLoop(w: number, h: number, r: number, opacity: number) {
  const s = new THREE.Shape()
  s.moveTo(-w / 2 + r, -h / 2)
  s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
  s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
  s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
  s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)
  const geo = new THREE.BufferGeometry().setFromPoints(s.getPoints(12))
  const mat = new THREE.LineBasicMaterial({ color: '#f1f3f0', transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })
  return new THREE.LineLoop(geo, mat)
}

/** Frosted glass card: translucent back, UI texture, 1px bright edge. `dim` fakes depth of field for back layers. */
function GlassCard({ w, h, tex, dim = false }: { w: number; h: number; tex: THREE.Texture; dim?: boolean }) {
  const edge = useMemo(() => edgeLoop(w, h, 0.09, dim ? 0.18 : 0.42), [w, h, dim])
  useEffect(() => () => { edge.geometry.dispose(); (edge.material as THREE.Material).dispose() }, [edge])
  return (
    <group>
      <RoundedBox args={[w, h, 0.04]} radius={0.09} smoothness={4}>
        <meshPhysicalMaterial color="#1a201c" transmission={0.6} roughness={0.35} thickness={0.1} transparent opacity={dim ? 0.55 : 0.85} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 0, 0.023]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} transparent opacity={dim ? 0.6 : 1} color={dim ? '#bbbbbb' : '#ffffff'} toneMapped={false} />
      </mesh>
      <primitive object={edge} position={[0, 0, 0.026]} />
    </group>
  )
}

/** Thin bright outline so dark device frames still read against the dark stage. */
function Outline({ w, h, r, z, opacity = 0.3 }: { w: number; h: number; r: number; z: number; opacity?: number }) {
  const edge = useMemo(() => edgeLoop(w, h, r, opacity), [w, h, r, opacity])
  useEffect(() => () => { edge.geometry.dispose(); (edge.material as THREE.Material).dispose() }, [edge])
  return <primitive object={edge} position={[0, 0, z]} />
}

function Monitor({ tex }: { tex: THREE.Texture }) {
  return (
    <group>
      <Outline w={4.5} h={2.85} r={0.08} z={0.072} />
      <RoundedBox args={[4.5, 2.85, 0.14]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial color="#1b201d" metalness={0.85} roughness={0.28} clearcoat={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.02, 0.072]}>
        <planeGeometry args={[4.3, 2.65]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, -1.85, -0.12]}>
        <boxGeometry args={[0.36, 0.9, 0.1]} />
        <meshPhysicalMaterial color="#202622" metalness={0.9} roughness={0.25} />
      </mesh>
      <RoundedBox args={[1.6, 0.08, 0.8]} radius={0.035} position={[0, -2.3, -0.1]}>
        <meshPhysicalMaterial color="#202622" metalness={0.9} roughness={0.25} />
      </RoundedBox>
    </group>
  )
}

function Phone({ tex }: { tex: THREE.Texture }) {
  return (
    <group>
      <Outline w={1.1} h={2.2} r={0.14} z={0.062} opacity={0.35} />
      <RoundedBox args={[1.1, 2.2, 0.12]} radius={0.14} smoothness={5}>
        <meshPhysicalMaterial color="#1b201d" metalness={0.85} roughness={0.25} clearcoat={0.8} />
      </RoundedBox>
      <mesh position={[0, 0, 0.062]}>
        <planeGeometry args={[1.0, 2.08]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  )
}

type V4 = [number, number, number, number] // x, y, z, rotationY
type Layer = { start: V4; end: V4; node: ReactNode }

function Stage({ progress }: { progress: MutableRefObject<number> }) {
  const { gl, camera } = useThree()
  const group = useRef<THREE.Group>(null!)
  const layers = useRef<(THREE.Group | null)[]>([])
  const k = useRef(STILL === 'ui' || reducedMotion() ? 1 : 0)

  const tex = useMemo(() => ({
    dash: makeTexture(1600, 1000, dashboard),
    phone: makeTexture(500, 1040, phone),
    chart: makeTexture(800, 520, chartCard),
    controls: makeTexture(700, 520, controlsCard, 5),
    kpi: makeTexture(600, 420, kpiCard, 6),
  }), [])

  useEffect(() => {
    const aniso = gl.capabilities.getMaxAnisotropy()
    const all = Object.values(tex)
    all.forEach((t) => { t.tex.anisotropy = aniso })
    // redraw once the brand fonts are ready so canvas text uses them
    Promise.all([
      document.fonts.load(`600 40px ${F.head}`), document.fonts.load(`400 20px ${F.mono}`), document.fonts.load(`500 20px ${F.body}`),
    ]).then(() => all.forEach((t) => t.redraw())).catch(() => {})
    return () => all.forEach((t) => t.tex.dispose())
  }, [gl, tex])

  // stacked (start) → separated in depth and fanned out (end)
  const LAYERS: Layer[] = useMemo(() => [
    { start: [0, 0.3, -0.25, 0], end: [2.15, 1.6, -1.4, -0.18], node: <GlassCard w={1.5} h={1.05} tex={tex.kpi.tex} dim /> },
    { start: [0, 0.2, -0.15, 0], end: [-2.25, -0.95, -1.0, 0.2], node: <GlassCard w={1.6} h={1.18} tex={tex.controls.tex} dim /> },
    { start: [0, 0.25, 0, 0], end: [0, 0.25, 0, 0], node: <Monitor tex={tex.dash.tex} /> },
    { start: [0.3, 0.1, 0.12, 0], end: [2.3, -0.45, 1.05, -0.28], node: <Phone tex={tex.phone.tex} /> },
    { start: [-0.3, 0.4, 0.2, 0], end: [-2.15, 1.2, 1.35, 0.24], node: <GlassCard w={1.8} h={1.17} tex={tex.chart.tex} /> },
  ], [tex])

  const look = useMemo(() => new THREE.Vector3(0, -0.45, 0), [])

  useFrame((state, dt) => {
    const still = STILL === 'ui' || reducedMotion()
    if (!still) k.current = THREE.MathUtils.damp(k.current, progress.current, 4, dt)
    const e = 1 - Math.pow(1 - k.current, 3)
    LAYERS.forEach((l, i) => {
      const g = layers.current[i]
      if (!g) return
      g.position.set(
        THREE.MathUtils.lerp(l.start[0], l.end[0], e),
        THREE.MathUtils.lerp(l.start[1], l.end[1], e),
        THREE.MathUtils.lerp(l.start[2], l.end[2], e),
      )
      g.rotation.y = THREE.MathUtils.lerp(l.start[3], l.end[3], e)
      if (!still) g.position.y += Math.sin(state.clock.elapsedTime * 0.6 + i * 1.3) * 0.03 * e // gentle hover once separated
    })
    // camera dolly: a few degrees across the scroll (max ~6°)
    const yaw = (k.current - 0.5) * THREE.MathUtils.degToRad(12) * (still ? 0 : 1)
    camera.position.set(Math.sin(yaw) * 12.5, 0.7, Math.cos(yaw) * 12.5)
    camera.lookAt(look)
    // pointer tilt on the whole group, clamped to ±5°
    const max = THREE.MathUtils.degToRad(5)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, still ? 0 : state.pointer.x * max, 3, dt)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, still ? 0 : -state.pointer.y * max, 3, dt)
  })

  return (
    <group ref={group}>
      {LAYERS.map((l, i) => (
        <group key={i} ref={(el) => { layers.current[i] = el }}>{l.node}</group>
      ))}
      {/* plinth with a thin green rim */}
      <mesh position={[0, -2.42, 0]}>
        <cylinderGeometry args={[3.2, 3.2, 0.14, 96]} />
        <meshPhysicalMaterial color="#0e1210" metalness={0.8} roughness={0.35} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, -2.35, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[3.2, 0.008, 8, 160]} />
        <meshStandardMaterial color="#2c7a35" emissive="#49d257" emissiveIntensity={0.55} />
      </mesh>
    </group>
  )
}

export default function FloatingUI({ progress, onLost }: { progress: MutableRefObject<number>; onLost?: () => void }) {
  return (
    <SceneCanvas name="ui" camera={{ position: [0, 0.7, 12.5], fov: 34 }} onLost={onLost}>
      {() => (
        <>
          <StudioLights rim={1.4} />
          <Stage progress={progress} />
          <Effects bloom={0.6} threshold={1} />
        </>
      )}
    </SceneCanvas>
  )
}
