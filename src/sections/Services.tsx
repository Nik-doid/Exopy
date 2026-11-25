import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { services } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { Icon } from '../components/Icons'
import { SectionHeading } from '../components/ui'

// Spotlight follows the pointer inside each card (CSS reads --mx/--my).
const track = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Services() {
  const grid = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      // Cards flip up out of the floor, staggered by grid position.
      gsap.from('.service', {
        rotationX: -28, y: 80, autoAlpha: 0, transformPerspective: 900, transformOrigin: '50% 100%',
        duration: 1.3, ease: 'expo.out', stagger: { each: 0.09, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: grid.current, start: 'top 80%', once: true },
      })
    }, grid)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" eyebrow="Our services" heading="WHAT WE" accent="CREATE." split
          lead="From ideas to impact: our services cover the full product journey." />
        <div className="services__grid" ref={grid}>
          {services.map((s) => (
            <article className="service" key={s.n} onMouseMove={track}>
              <span className="service__n">{s.n}</span>
              <div className="service__icon"><Icon name={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
