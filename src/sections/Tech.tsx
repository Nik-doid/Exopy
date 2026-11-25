import { AnimatePresence, motion } from 'motion/react'
import { useState, type KeyboardEvent } from 'react'
import { tech } from '../content/site'
import { BrandIcon } from '../components/Icons'
import { Reveal } from '../components/ui'

const cats = Object.keys(tech)

export function Tech() {
  const [cat, setCat] = useState(cats[0])

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = (cats.indexOf(cat) + (e.key === 'ArrowRight' ? 1 : -1) + cats.length) % cats.length
    setCat(cats[i])
    document.getElementById(`tab-${i}`)?.focus()
  }

  return (
    <section className="section" aria-labelledby="tech-title" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="tech__wrap">
          <div>
            <span className="eyebrow">Our technology</span>
            <h2 id="tech-title" className="display h2" style={{ marginTop: 18 }}>
              POWERED BY THE RIGHT <span className="accent">TECHNOLOGY.</span>
            </h2>
            <div className="tabs" role="tablist" aria-label="Technology categories" onKeyDown={onKey}>
              {cats.map((c, i) => (
                <button key={c} id={`tab-${i}`} role="tab" className="tab" aria-selected={cat === c} aria-controls="tech-panel"
                  tabIndex={cat === c ? 0 : -1} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
            <div id="tech-panel" role="tabpanel" aria-labelledby={`tab-${cats.indexOf(cat)}`}>
              <AnimatePresence mode="wait">
                <motion.ul key={cat} className="tech__grid"
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                  {tech[cat].map((t) => <li key={t} className="tech__item"><BrandIcon name={t} />{t}</li>)}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
          <div className="tech__visual">
            <img src="/img/projects/project-6.webp" alt="" loading="lazy" width={1280} height={960} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
