import { Fragment, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { gsap, reducedMotion } from '../motion'
import { Arrow } from './Icons'
import { useMagnetic } from './useTilt'

type DivProps = HTMLAttributes<HTMLDivElement>

/** Fade + rise when scrolled into view (GSAP ScrollTrigger, plays once). */
export function Reveal({ children, delay = 0, y = 40, ...rest }: DivProps & { delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        autoAlpha: 0, y, duration: 1.1, delay, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    })
    return () => ctx.revert()
  }, [delay, y])
  return <div ref={ref} {...rest}>{children}</div>
}

/** Words wrapped in masks; each word rises from below its mask. */
export function SplitText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}><span className={`split-w ${className}`}><span className="split-i">{w}</span></span>{' '}</Fragment>
      ))}
    </>
  )
}

/** Animates every .split-i inside `ref` when it scrolls into view (or immediately with `onLoad`). */
export function useSplitReveal<T extends HTMLElement>(opts: { onLoad?: boolean; delay?: number } = {}) {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    if (reducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current!.querySelectorAll('.split-i'), {
        yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.06, delay: opts.delay ?? 0, ease: 'expo.out',
        scrollTrigger: opts.onLoad ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [opts.onLoad, opts.delay])
  return ref
}

export function Button({ href, children, variant = 'primary', size, arrow, className = '' }: {
  href?: string; children: ReactNode; variant?: 'primary' | 'ghost'; size?: 'sm'; arrow?: boolean; className?: string
}) {
  const ref = useMagnetic<HTMLAnchorElement>(0.25)
  return (
    <a ref={ref} className={`btn btn--${variant}${size ? ' btn--sm' : ''} ${className}`} href={href}>
      {children}
      {arrow && <Arrow size={size ? 14 : 16} />}
    </a>
  )
}

export function SectionHeading({ eyebrow, heading, accent, lead, split, id }: {
  eyebrow?: string; heading: string; accent: string; lead?: string; split?: boolean; id?: string
}) {
  const ref = useSplitReveal<HTMLHeadingElement>()
  return (
    <div className={`section-head${split ? ' section-head--split' : ''}`}>
      <div style={{ display: 'grid', gap: 18 }}>
        {eyebrow && <Reveal y={12}><span className="eyebrow">{eyebrow}</span></Reveal>}
        <h2 className="display h2" id={id} ref={ref}>
          <SplitText text={heading} /> <SplitText text={accent} className="accent" />
        </h2>
      </div>
      {lead && <Reveal delay={0.2}><p className="lead">{lead}</p></Reveal>}
    </div>
  )
}

/** Inline heading with split reveal, for sections that lay out their own header. */
export function SplitHeading({ heading, accent, id, className = 'display h2', style, br }: {
  heading: string; accent: string; id?: string; className?: string; style?: React.CSSProperties; br?: boolean
}) {
  const ref = useSplitReveal<HTMLHeadingElement>()
  return (
    <h2 className={className} id={id} ref={ref} style={style}>
      <SplitText text={heading} />{br ? <br /> : ' '}<SplitText text={accent} className="accent" />
    </h2>
  )
}
