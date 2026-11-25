import { useState, type FormEvent } from 'react'
import { contact } from '../content/site'
import { Arrow } from '../components/Icons'
import { Reveal } from '../components/ui'

type Errors = Partial<Record<'name' | 'email' | 'projectType' | 'message', string>>
type Status = { kind: 'idle' | 'sending' | 'ok' | 'err' | 'unconfigured'; msg?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(d: Record<string, string>): Errors {
  const e: Errors = {}
  if (!d.name?.trim()) e.name = 'Please enter your name.'
  if (!EMAIL.test(d.email?.trim() ?? '')) e.email = 'Please enter a valid email address.'
  if (!d.projectType) e.projectType = 'Please choose a project type.'
  if ((d.message?.trim().length ?? 0) < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const form = ev.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.website) return // honeypot: bots fill hidden fields
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus()
      return
    }
    if (!contact.formEndpoint) {
      setStatus({ kind: 'unconfigured', msg: 'The contact form is not connected yet. Set VITE_CONTACT_ENDPOINT to enable submissions.' })
      return
    }
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus({ kind: 'ok', msg: "Thanks! Your message is on its way. We'll be in touch soon." })
    } catch {
      setStatus({ kind: 'err', msg: 'Something went wrong sending your message. Please try again.' })
    }
  }

  const field = (name: keyof Errors) => ({
    name, id: `f-${name}`, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `e-${name}` : undefined,
  })
  const err = (name: keyof Errors) => errors[name] && <span className="field__error" id={`e-${name}`}>{errors[name]}</span>

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__grid">
        <Reveal>
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 id="contact-title" className="display contact__title">{contact.heading}<br /><span className="accent">{contact.accent}</span></h2>
          <p className="lead">{contact.text}</p>
          <dl className="contact__info">
            <div><dt>Email</dt><dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <span className="muted">Email coming soon</span>}</dd></div>
            <div><dt>Location</dt><dd>{contact.location || <span className="muted">Location coming soon</span>}</dd></div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="form" noValidate onSubmit={onSubmit} aria-label={contact.cta}>
            <div className="form__row">
              <div className="field"><label htmlFor="f-name">Name</label><input {...field('name')} autoComplete="name" />{err('name')}</div>
              <div className="field"><label htmlFor="f-email">Email</label><input {...field('email')} type="email" autoComplete="email" />{err('email')}</div>
            </div>
            <div className="form__row">
              <div className="field"><label htmlFor="f-company">Company <span>(optional)</span></label><input id="f-company" name="company" autoComplete="organization" /></div>
              <div className="field">
                <label htmlFor="f-projectType">Project type</label>
                <select {...field('projectType')} defaultValue="">
                  <option value="" disabled>Select a type</option>
                  {contact.projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
                {err('projectType')}
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-budget">Budget <span>(optional)</span></label>
              <select id="f-budget" name="budget" defaultValue="">
                <option value="">Prefer not to say</option>
                {contact.budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="field"><label htmlFor="f-message">Message</label><textarea {...field('message')} />{err('message')}</div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
            <button className="btn btn--primary" type="submit" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? <><span className="spinner" /> Sending…</> : <>{contact.cta} <Arrow /></>}
            </button>
            <div aria-live="polite">
              {status.msg && <p className={`form__status${status.kind === 'ok' ? ' form__status--ok' : status.kind === 'err' ? ' form__status--err' : ''}`}>{status.msg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
