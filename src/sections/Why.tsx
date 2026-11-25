import { motion, useReducedMotion } from 'motion/react'
import { why } from '../content/site'
import { Reveal, SectionHeading } from '../components/ui'

const left = why.principles.slice(0, 3)
const right = why.principles.slice(3)

// Connector lines from the core to each column item (viewBox matches the 3-column layout ratio).
const lines = [
  'M500 300 C420 300 380 90 330 90', 'M500 300 L330 300', 'M500 300 C420 300 380 510 330 510',
  'M500 300 C580 300 620 90 670 90', 'M500 300 L670 300', 'M500 300 C580 300 620 510 670 510',
]

function Item({ p, n }: { p: (typeof why.principles)[number]; n: number }) {
  return (
    <div className="why__item">
      <h3><span className="mono">0{n}</span>{p.title}</h3>
      <p>{p.text}</p>
    </div>
  )
}

export function Why() {
  const reduce = useReducedMotion()
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading id="why-title" eyebrow="Principles" heading={why.heading} accent={why.accent} />
        <div className="why__system">
          <svg className="why__lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
            {lines.map((d, i) => (
              <motion.path
                key={i} d={d} fill="none" stroke="#49d257" strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </svg>
          <Reveal className="why__col why__col--left">{left.map((p, i) => <Item key={p.title} p={p} n={i + 1} />)}</Reveal>
          <Reveal className="why__core" delay={0.1}>
            <svg className="why__rings" viewBox="0 0 400 400" aria-hidden="true">
              <defs>
                <radialGradient id="why-glow"><stop offset="0" stopColor="#49d257" stopOpacity=".22" /><stop offset="1" stopColor="#49d257" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="200" cy="200" r="190" fill="url(#why-glow)" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,.09)" />
              <circle cx="200" cy="200" r="110" fill="#0d100e" stroke="rgba(73,210,87,.4)" />
              <motion.g style={{ transformOrigin: '200px 200px' }} animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
                <circle cx="200" cy="200" r="150" fill="none" stroke="#49d257" strokeWidth="1.5" strokeDasharray="2 14" />
                <circle cx="350" cy="200" r="5" fill="#49d257" />
                <circle cx="50" cy="200" r="3" fill="#49d257" opacity=".6" />
              </motion.g>
            </svg>
            <img src="/logo.png" alt="" />
          </Reveal>
          <Reveal className="why__col" delay={0.15}>{right.map((p, i) => <Item key={p.title} p={p} n={i + 4} />)}</Reveal>
        </div>
      </div>
    </section>
  )
}
