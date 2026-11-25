import {
  siReact, siNextdotjs, siJavascript, siTypescript, siPhp, siLaravel, siCodeigniter, siNodedotjs,
  siMysql, siPostgresql, siMongodb, siCloudflare, siDocker, siGit, siGithubactions, siFigma, siGreensock,
  siGithub, siX, siYoutube, siDiscord,
} from 'simple-icons'
import type { IconName, Social } from '../content/site'

const line: Record<IconName, JSX.Element> = {
  saas: <><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9a4 4 0 0 1 0 8H7z" /><path d="M10 14h4" /></>,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  design: <><path d="M4 20l4-1L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4z" /><path d="M14 7l3 3" /></>,
  api: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>,
  product: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  pen: <><path d="M14 4l6 6-9 9H5v-6l9-9z" /><path d="M11.5 6.5l6 6" /></>,
  rocket: <><path d="M14 4c3 0 6 3 6 6l-7 7-6-6 7-7z" /><path d="M7 11l-3 1 1-4 4-1M13 17l-1 3 4-1 1-4M15 9h.01" /></>,
  growth: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
}

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{line[name]}</svg>
  )
}

export const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M5 11l6-6M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Brand marks (monochrome). Spline / LinkedIn are not in simple-icons, so they use simple drawn paths.
const SPLINE = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.5a6.5 6.5 0 0 1 6.36 5.16A4.5 4.5 0 0 0 12 9a4.5 4.5 0 0 1-6.36 1.66A6.5 6.5 0 0 1 12 5.5zm0 13a6.5 6.5 0 0 1-6.36-5.16A4.5 4.5 0 0 0 12 15a4.5 4.5 0 0 1 6.36-1.66A6.5 6.5 0 0 1 12 18.5z'
const LINKEDIN = 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'

const brand: Record<string, string> = {
  React: siReact.path, 'Next.js': siNextdotjs.path, JavaScript: siJavascript.path, TypeScript: siTypescript.path,
  PHP: siPhp.path, Laravel: siLaravel.path, CodeIgniter: siCodeigniter.path, 'Node.js': siNodedotjs.path,
  MySQL: siMysql.path, PostgreSQL: siPostgresql.path, MongoDB: siMongodb.path,
  Cloudflare: siCloudflare.path, Docker: siDocker.path, Git: siGit.path, 'CI/CD': siGithubactions.path,
  Figma: siFigma.path, Spline: SPLINE, GSAP: siGreensock.path,
}

export function BrandIcon({ name }: { name: string }) {
  const d = brand[name]
  if (!d) return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
}

const social: Record<Social['icon'], string> = {
  github: siGithub.path, x: siX.path, youtube: siYoutube.path, discord: siDiscord.path, linkedin: LINKEDIN,
}

export const SocialIcon = ({ icon }: { icon: Social['icon'] }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={social[icon]} /></svg>
)
