import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger } from '../../motion'

/** `?still=hero` / `?still=ui`: render one clean frame of that scene and offer it as a PNG download. */
export const STILL = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('still') : null

type Props = {
  name: 'hero' | 'ui'
  camera: { position: [number, number, number]; fov: number }
  onLost?: () => void
  onReady?: () => void
  paused?: boolean // stop the render loop (e.g. while the layer is faded out)
  maxDpr?: number
  opaque?: boolean // paint the page colour instead of a transparent canvas
  children: (low: boolean) => ReactNode
}

/**
 * Shared canvas shell: DPR capped at 1.5 and lowered by PerformanceMonitor, paused while off screen,
 * context loss reported to the parent (which swaps in the fallback image), still-capture mode.
 */
export default function SceneCanvas({ name, camera, onLost, onReady, paused = false, opaque = false, maxDpr = 1.5, children }: Props) {
  const still = STILL === name
  const wrap = useRef<HTMLDivElement>(null)
  const [dpr, setDpr] = useState(maxDpr)
  const [low, setLow] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (!wrap.current || still) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [still])

  useEffect(() => {
    if (!still) return
    const t = setTimeout(() => {
      const c = wrap.current?.querySelector('canvas')
      if (!c) return
      const a = document.createElement('a')
      a.id = 'still-download'; a.download = `${name}-still.png`; a.href = c.toDataURL('image/png'); a.textContent = 'Download still'
      Object.assign(a.style, { position: 'fixed', top: '90px', left: '20px', zIndex: '99', color: '#49d257' })
      document.body.appendChild(a)
    }, 3500)
    return () => clearTimeout(t)
  }, [still, name])

  return (
    <div ref={wrap} style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={still ? 2 : dpr}
        frameloop={visible && !paused ? 'always' : 'demand'}
        camera={camera}
        gl={{ antialias: false, alpha: !still && !opaque, powerPreference: 'high-performance', preserveDrawingBuffer: still }}
        aria-hidden="true"
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); onLost?.() })
          // canvases mount lazily: pinned sections below need fresh measurements
          requestAnimationFrame(() => { ScrollTrigger.refresh(); onReady?.() })
        }}
      >
        {(still || opaque) && <color attach="background" args={['#080a09']} />}
        <PerformanceMonitor onDecline={() => { setDpr(1); setLow(true) }} />
        {children(low)}
      </Canvas>
    </div>
  )
}
