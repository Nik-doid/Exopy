import { showDemoTestimonials, testimonials } from '../content/site'
import { Reveal, SectionHeading } from '../components/ui'

export function Testimonials() {
  const real = testimonials.filter((t) => !t.placeholder)
  const list = real.length ? real : showDemoTestimonials ? testimonials : []
  if (!list.length) return null // hidden until real testimonials exist

  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading id="testimonials-title" eyebrow={real.length ? 'Testimonials' : 'Demo content'} heading="WHAT PEOPLE" accent="SAY." />
        <div className="testimonials__grid">
          {list.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="quote" style={{ margin: 0 }}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="quote__avatar">{t.image ? <img src={t.image} alt="" /> : t.name.charAt(0)}</span>
                  <span><b>{t.name}</b><br /><span className="muted">{t.position}, {t.company}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
