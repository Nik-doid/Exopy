import { useLayoutEffect, useRef } from 'react'
import { process } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { Icon } from '../components/Icons'
import { SectionHeading } from '../components/ui'

export function Process() {
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      // Desktop: pin the section; the line fills and each step lights up in turn.
      mm.add('(min-width: 901px)', () => {
        const steps = gsap.utils.toArray<HTMLElement>('.step')
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section.current, start: 'top top', end: '+=140%', pin: true, scrub: 1 },
        })
        tl.fromTo('.timeline__fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: steps.length }, 0)
        steps.forEach((s, i) => {
          tl.fromTo(s, { autoAlpha: 0.25, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, i * 0.95)
            .to(s.querySelector('.step__dot'), {
              backgroundColor: '#49d257', color: '#080a09', boxShadow: '0 0 0 6px #0d100e, 0 0 40px 0 rgba(73,210,87,.45)', duration: 0.4,
            }, i * 0.95 + 0.2)
        })
      })
      // Mobile: plain scroll, vertical line fills alongside.
      mm.add('(max-width: 900px)', () => {
        gsap.fromTo('.timeline__fill', { scaleY: 0 }, {
          scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true },
        })
        gsap.utils.toArray<HTMLElement>('.step').forEach((s) => {
          gsap.from(s, { autoAlpha: 0, x: 30, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 85%', once: true } })
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section process" aria-labelledby="process-title" ref={section}>
      <div className="container">
        <SectionHeading id="process-title" eyebrow="Our approach" heading="FROM IDEA TO" accent="IMPACT." />
        <div className="timeline" role="list">
          <div className="timeline__track" aria-hidden="true"><div className="timeline__fill" /></div>
          {process.map((s) => (
            <div className="step" role="listitem" key={s.n}>
              <div className="step__dot"><Icon name={s.icon} /></div>
              <span className="mono">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
