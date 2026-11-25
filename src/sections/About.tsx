import { useLayoutEffect, useRef } from 'react'
import { about } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { Reveal, SplitHeading } from '../components/ui'
import { useTilt } from '../components/useTilt'

export function About() {
  const stage = useRef<HTMLDivElement>(null)
  const tilt = useTilt<HTMLDivElement>(5)

  // Layers start stacked flat and separate in depth as the section scrolls through.
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const st = { trigger: stage.current, start: 'top 85%', end: 'center 40%', scrub: 1 }
      gsap.fromTo('.stack3d__layer--1', { z: 0 }, { z: -60, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.stack3d__layer--2', { z: 0 }, { z: 50, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.stack3d__layer--3', { z: 0 }, { z: 150, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.stack3d__chip--a', { y: 60, z: 0 }, { y: -20, z: 220, ease: 'none', scrollTrigger: st })
      gsap.fromTo('.stack3d__chip--b', { y: -40, z: 0 }, { y: 30, z: 260, ease: 'none', scrollTrigger: st })
      gsap.from('.stack3d__bars i', {
        scaleY: 0, transformOrigin: 'bottom', duration: 1.2, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: stage.current, start: 'top 70%', once: true },
      })
    }, stage)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div>
          <Reveal y={12}><span className="eyebrow">About</span></Reveal>
          <SplitHeading id="about-title" heading={about.heading} accent={about.accent} style={{ marginTop: 18 }} />
          <Reveal delay={0.1}>
            <p className="about__sub">{about.sub}</p>
            <div className="about__body">{about.body.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
          <div className="principles" role="list">
            {about.principles.map((p, i) => (
              <Reveal className="principle" key={p.n} delay={0.1 + i * 0.1} role="listitem">
                <span className="mono">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="stack3d" ref={stage} aria-hidden="true">
          <div className="stack3d__tilt" ref={tilt}>
            <div className="stack3d__plane">
              <div className="stack3d__layer stack3d__layer--1" />
              <div className="stack3d__layer stack3d__layer--2" />
              <div className="stack3d__layer stack3d__layer--3">
                <div className="stack3d__row"><i /><i /><i /></div>
                <div className="stack3d__bars">
                  {[38, 62, 48, 80, 56, 92, 70].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
                </div>
                <span className="stack3d__sweep" />
              </div>
              <div className="stack3d__chip stack3d__chip--a"><span className="muted">Idea</span><b>Product</b></div>
              <div className="stack3d__chip stack3d__chip--b"><span className="muted">Status</span><b><span className="accent">●</span> Shipping</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
