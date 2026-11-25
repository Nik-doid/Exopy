import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { products, productsIntro, type Product } from '../content/site'
import { Button, Reveal, SplitHeading } from '../components/ui'
import { useScrollProgress } from '../components/scenes/useScrollProgress'

const FloatingUI = lazy(() => import('../components/scenes/FloatingUI'))
const STILL = new URLSearchParams(location.search).get('still') === 'ui'
const desktop3D = () => {
  if (STILL) return true
  if (window.innerWidth < 901) return false // reduced motion keeps 3D but static and unpinned
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

/** Pre-rendered frame of the FloatingUI scene: phones, reduced motion, no WebGL, context loss. */
function UIFallback() {
  return (
    <picture className="products__fallback" aria-hidden="true">
      <source media="(max-width: 767px)" srcSet="/img/floating-ui-still-mobile.webp" />
      <img src="/img/floating-ui-still.webp" alt="" loading="lazy" width={1600} height={1200} />
    </picture>
  )
}

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="product">
      <div className="product__head">
        <div className="product__logo">{p.logo ? <img src={p.logo} alt="" /> : p.name.charAt(0)}</div>
        <span className={`product__status${p.status === 'Live' ? ' product__status--live' : ''}`}>{p.status}</span>
      </div>
      <div>
        <h3>{p.name}</h3>
        <span className="product__cat">{p.category}</span>
      </div>
      <p>{p.description}</p>
      <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      {p.url && <a href={p.url} target="_blank" rel="noopener">Visit product →</a>}
      {p.placeholder && <span className="demo-tag">Placeholder: details coming soon</span>}
    </article>
  )
}

export function Products() {
  const [enabled] = useState(desktop3D)
  const [mounted, setMounted] = useState(STILL)
  const [lost, setLost] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  // Pin the stage while the panels separate (desktop 3D only); progress lives in a ref for the scene.
  const progress = useScrollProgress('#products-stage', { start: 'top top', end: '+=120%', pin: true, enabled: enabled && !STILL })

  // Mount the 3D chunk only when the section approaches the viewport.
  useEffect(() => {
    if (!enabled || mounted || !stage.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMounted(true); io.disconnect() } }, { rootMargin: '400px' })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [enabled, mounted])

  return (
    <section id="products" className="products" aria-labelledby="products-title">
      <div className="products__stage" id="products-stage" ref={stage}>
        <div className="container products__intro">
          <div className="products__copy">
            <Reveal y={12}><span className="eyebrow">{productsIntro.eyebrow}</span></Reveal>
            <SplitHeading id="products-title" heading={productsIntro.heading} accent={productsIntro.accent} style={{ marginTop: 18 }} />
            <Reveal delay={0.15}>
              <p className="lead">{productsIntro.text}</p>
              <Button href="#products-list" arrow>Explore Products</Button>
            </Reveal>
          </div>
          <div className="products__canvas">
            {enabled && mounted && !lost
              ? <Suspense fallback={<UIFallback />}><FloatingUI progress={progress} onLost={() => setLost(true)} /></Suspense>
              : <UIFallback />}
          </div>
        </div>
      </div>
      <div className="container">
        <div className="products__list" id="products-list">
          {products.map((p, i) => <Reveal key={i} delay={i * 0.1}><ProductCard p={p} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
