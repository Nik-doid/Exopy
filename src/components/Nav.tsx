import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav } from '../content/site'
import { Arrow } from './Icons'
import { lenis } from '../motion'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Active link: the section crossing the upper-middle band of the viewport.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    nav.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) lenis?.stop(); else lenis?.start()
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${scrolled || open ? ' nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__logo" aria-label="EXOPY home">
          <img src="/logo.png" alt="EXOPY" width={175} height={168} style={{ objectFit: 'contain' }} />
        </a>
        <nav aria-label="Primary">
          <ul className="nav__links">
            {nav.map((l) => (
              <li key={l.id}>
                <a className="nav__link" href={`#${l.id}`} aria-current={active === l.id}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--primary btn--sm nav__cta" href="#contact">Let's Talk <Arrow size={14} /></a>
        <button className="nav__toggle" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu" className="nav__drawer" aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {nav.map((l, i) => (
              <motion.a
                key={l.id} href={`#${l.id}`} className="nav__drawer-link" aria-current={active === l.id}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}
              >
                {l.label} <Arrow size={20} />
              </motion.a>
            ))}
            <a className="btn btn--primary" href="#contact" onClick={() => setOpen(false)}>Let's Talk <Arrow /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
