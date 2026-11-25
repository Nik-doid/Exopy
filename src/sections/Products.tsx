import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { products, productsIntro, type Product } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { Button, Reveal, SplitHeading } from '../components/ui'
import { useTilt } from '../components/useTilt'

const GlassCubes = lazy(() => import('../components/GlassCubes'))

/** Mount the WebGL cubes only on capable desktops once the dashboard is near the viewport. */
function useCubes(ref: React.RefObject<HTMLElement>) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (reducedMotion() || window.innerWidth < 768 || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { rootMargin: '200px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref])
  return on
}

/** Floating analytics dashboard, drawn in HTML/SVG. Illustrative figures only. */
function DashboardMock() {
  const stage = useRef<HTMLDivElement>(null)
  const tilt = useTilt<HTMLDivElement>(7)
  const cubes = useCubes(stage)

  // Cards start flat on the window and lift off into depth as you scroll (reference video A).
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: stage.current, start: 'top 90%', end: 'center 45%', scrub: 1 }
      gsap.fromTo('.dash__tilt', { rotationX: 38, rotationY: -22, rotationZ: 8 }, { rotationX: 16, rotationY: -22, rotationZ: 3, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.dash__card--a', { z: 0, x: 40 }, { z: 110, x: 0, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.dash__card--b', { z: 0, y: 40 }, { z: 160, y: 0, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.dash__card--c', { z: 0, y: -30 }, { z: 80, y: 0, ease: 'none', scrollTrigger: st })
      gsap.from('.dash__line', {
        strokeDashoffset: 600, duration: 2, ease: 'expo.out',
        scrollTrigger: { trigger: stage.current, start: 'top 70%', once: true },
      })
    }, stage)
    return () => ctx.revert()
  }, [])

  return (
    <div className="dash" ref={stage} aria-hidden="true">
      <div className="dash__persp" ref={tilt}>
        <div className="dash__tilt">
          <div className="dash__win">
            <div className="dash__side"><img src="/logo.png" alt="" /><i /><i /><i /><i /></div>
            <div className="dash__main">
              <div className="dash__top">Analytics <span className="dash__pill">+24%</span></div>
              <div className="dash__chart">
                <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="dm-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#49d257" stopOpacity=".35" />
                      <stop offset="1" stopColor="#49d257" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#0d100e" strokeOpacity=".06" />)}
                  <path d="M0 95 C30 90 40 70 70 72 S110 92 140 70 S190 30 215 48 S260 20 300 12 V120 H0 Z" fill="url(#dm-fill)" />
                  <path className="dash__line" d="M0 95 C30 90 40 70 70 72 S110 92 140 70 S190 30 215 48 S260 20 300 12"
                    fill="none" stroke="#2fbf42" strokeWidth="2.5" strokeDasharray="600" strokeDashoffset="0" />
                </svg>
              </div>
            </div>
          </div>
          <div className="dash__card dash__card--a">Active users<b>24.8k</b><small>↑ 12.5%</small></div>
          <div className="dash__card dash__card--b">Total growth<b>$12.5k</b></div>
          <div className="dash__card dash__card--c">
            Recent activity
            <div className="dash__activity"><span>New signup</span><span>Payment received</span><span>Project created</span></div>
          </div>
        </div>
      </div>
      {cubes ? (
        <div className="dash__gl"><Suspense fallback={null}><GlassCubes /></Suspense></div>
      ) : (
        <><div className="dash__cube dash__cube--1" /><div className="dash__cube dash__cube--2" /></>
      )}
    </div>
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
  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="container">
        <Reveal className="products__panel" y={80}>
          <div className="products__intro">
            <div>
              <span className="eyebrow">{productsIntro.eyebrow}</span>
              <SplitHeading id="products-title" heading={productsIntro.heading} accent={productsIntro.accent} style={{ marginTop: 18 }} />
              <p className="lead">{productsIntro.text}</p>
              <Button href="#products-list" arrow>Explore Products</Button>
            </div>
            <DashboardMock />
          </div>
          <div className="products__list" id="products-list">
            {products.map((p, i) => <Reveal key={i} delay={i * 0.1}><ProductCard p={p} /></Reveal>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
