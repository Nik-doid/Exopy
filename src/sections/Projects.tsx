import { AnimatePresence, motion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { projects, projectsIntro, type Project } from '../content/site'
import { gsap, reducedMotion } from '../motion'
import { ArrowUpRight } from '../components/Icons'
import { Reveal, SplitHeading } from '../components/ui'
import { useTilt } from '../components/useTilt'

const filters = ['All', ...new Set(projects.map((p) => p.category))]

function ProjectCard({ p }: { p: Project }) {
  const tilt = useTilt<HTMLAnchorElement>(6)
  const media = useRef<HTMLDivElement>(null)

  // Image drifts inside its frame while the card crosses the viewport.
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(media.current!.querySelector('img'), { yPercent: -8 }, {
        yPercent: 8, ease: 'none', scrollTrigger: { trigger: media.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <a ref={tilt} className="project__card" href={p.url || '#projects'} {...(p.url ? { target: '_blank', rel: 'noopener' } : {})}>
      <div className="project__media" ref={media}>
        <img src={p.image} alt={`${p.name}, ${p.category} project preview`} loading="lazy" width={1280} height={960} />
      </div>
      <span className="project__sheen" aria-hidden="true" />
      <span className="project__arrow"><ArrowUpRight /></span>
      <div className="project__info">
        <div className="project__tags">
          <span className="tag">{p.category}</span>
          {p.placeholder && <span className="tag tag--demo">Demo project</span>}
        </div>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <span className="project__meta">{p.client} · {p.tech.join(' / ')}</span>
      </div>
    </a>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div style={{ display: 'grid', gap: 18 }}>
            <Reveal y={12}><span className="eyebrow">Our work</span></Reveal>
            <SplitHeading id="projects-title" heading={projectsIntro.heading} accent={projectsIntro.accent} />
            <Reveal delay={0.15}><p className="lead">{projectsIntro.text}</p></Reveal>
          </div>
          <Reveal className="filters" role="group" aria-label="Filter projects" delay={0.2}>
            {filters.map((f) => (
              <button key={f} className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </Reveal>
        </div>
        <motion.ul className="projects__grid" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.image} className="project" layout
                initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
