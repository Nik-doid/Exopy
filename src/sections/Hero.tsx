import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { hero } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { Button, SplitText } from '../components/ui'

const GlassFan = lazy(() => import('../components/scenes/GlassFan'))
const STILL = new URLSearchParams(location.search).get('still') === 'hero'

const hasWebGL = () => {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

/** Pre-rendered frame of the real 3D scene: phones, reduced motion, no WebGL, and while the 3D chunk loads. */
export function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <picture>
        <source media="(max-width: 767px)" srcSet="/img/hero-still-mobile.webp" />
        <img src="/img/hero-still.webp" alt="" width={1389} height={1600} {...{ fetchpriority: 'high' }} />
      </picture>
    </div>
  )
}

export function Hero() {
  const [use3D, setUse3D] = useState(STILL)
  const [lost, setLost] = useState(false) // WebGL context lost: fall back to the still image
  const [ready, setReady] = useState(false) // 3D canvas created: hide the still
  const [layer, setLayer] = useState<HTMLDivElement | null>(null)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    // Reduced motion still gets the 3D object, rendered static (GlassFan skips opening/idle/parallax).
    if (STILL || window.innerWidth < 768 || !hasWebGL()) return
    // Defer the heavy chunk until the browser is idle so text paints first.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 300))
    ric(() => setUse3D(true))
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__title .split-i', { yPercent: 115, rotate: 5, duration: 1.4, stagger: 0.08 }, 0.15)
        .from('.hero__fade', { autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.1 }, 0.6)
        .from('.hero__visual', { autoAlpha: 0, scale: 0.85, duration: 2 }, 0)
        .from('.hero__scroll', { autoAlpha: 0, duration: 1 }, 1.2)

      // Scroll out: copy lifts and fades, visual drifts slower (depth).
      gsap.to('.hero__copy', {
        yPercent: -30, autoAlpha: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 30%', scrub: true },
      })
      gsap.to('.hero-fallback', {
        yPercent: 15, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" ref={root}>
      {/* still image until the live scene is up (and permanently on phones / without WebGL) */}
      <div className={`hero__visual${use3D && ready && !lost ? ' is-live' : ''}`}><HeroFallback /></div>
      {/* live glass fan: fixed background layer behind the whole page, choreographed by scroll */}
      {use3D && !lost && createPortal(
        <div className="bg3d" ref={setLayer} aria-hidden="true">
          <Suspense fallback={null}><GlassFan layer={layer} onReady={() => setReady(true)} onLost={() => setLost(true)} /></Suspense>
        </div>,
        document.body,
      )}

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="display hero__title">
            <span className="line"><SplitText text={hero.lines[0]} /></span>
            <span className="line"><SplitText text={hero.lines[1]} /> <SplitText text={hero.accent} className="accent" /></span>
          </h1>
          <p className="hero__sub hero__fade">{hero.sub}</p>
          <p className="hero__desc hero__fade">{hero.description}</p>
          <div className="hero__ctas hero__fade">
            <Button href={hero.primary.href} arrow>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="ghost">{hero.secondary.label}</Button>
          </div>
        </div>
      </div>
      <a href="#about" className="hero__scroll"><i />Scroll to explore</a>
    </section>
  )
}
