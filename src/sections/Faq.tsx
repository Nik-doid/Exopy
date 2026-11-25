import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { faq } from '../content/site'
import { Reveal } from '../components/ui'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <Reveal>
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="display h2" style={{ marginTop: 18 }}>QUESTIONS, <span className="accent">ANSWERED.</span></h2>
          <p className="lead" style={{ marginTop: 20 }}>Can't find what you're looking for? <a className="accent" href="#contact">Get in touch.</a></p>
        </Reveal>
        <Reveal className="faq__list" delay={0.1}>
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div className="faq__item" key={f.q}>
                <h3 style={{ margin: 0 }}>
                  <button className="faq__q" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}<span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq__a"
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
