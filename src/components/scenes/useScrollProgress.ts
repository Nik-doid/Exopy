import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger, reducedMotion } from '../../motion'

type Opts = { start?: string; end?: string; pin?: boolean; enabled?: boolean }

/**
 * ScrollTrigger progress (0..1) for `trigger`, stored in a ref so 3D scenes can read it
 * in useFrame without React re-renders. Optionally pins the trigger element.
 */
export function useScrollProgress(trigger: string, { start = 'top top', end = 'bottom top', pin = false, enabled = true }: Opts = {}) {
  const progress = useRef(0)
  useLayoutEffect(() => {
    if (!enabled || reducedMotion()) return
    const st = ScrollTrigger.create({
      trigger, start, end, pin,
      onUpdate: (s) => { progress.current = s.progress },
    })
    return () => st.kill()
  }, [trigger, start, end, pin, enabled])
  return progress
}
