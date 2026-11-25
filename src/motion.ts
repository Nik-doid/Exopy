import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export let lenis: Lenis | null = null

/** Smooth scroll that still uses native scrolling underneath (keyboard, scrollbar, anchors keep working). */
export function initMotion() {
  if (reducedMotion()) return
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)

  // Route every in-page anchor through Lenis so the eased scroll matches wheel scrolling.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!a || a.getAttribute('href') === '#') return
    const target = document.querySelector(a.getAttribute('href')!)
    if (!target) return
    e.preventDefault()
    lenis?.scrollTo(target as HTMLElement, { offset: -64, force: true })
    history.replaceState(null, '', a.getAttribute('href'))
  })
}

export { gsap, ScrollTrigger }
