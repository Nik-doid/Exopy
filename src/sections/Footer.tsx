import { company, legal, nav, products, services, socials } from '../content/site'
import { SocialIcon } from '../components/Icons'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__arc" aria-hidden="true" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/logo.png" alt="EXOPY" width={175} height={168} style={{ objectFit: 'contain' }} />
            <p className="footer__tagline">{company.tagline}</p>
            <p>{company.description}</p>
            <div className="socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href || '#'} aria-label={s.label} {...(s.href ? { target: '_blank', rel: 'noopener' } : {})}>
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer">
            <h4>Quick links</h4>
            <ul>{nav.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}</ul>
          </nav>
          <div>
            <h4>Services</h4>
            <ul>{services.map((s) => <li key={s.n}><a href="#services">{s.title.replace(' Development', '')}</a></li>)}</ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              {products.map((p, i) => <li key={i}><a href="#products">{p.name}{p.status === 'Coming Soon' ? ' (soon)' : ''}</a></li>)}
            </ul>
            <h4 style={{ marginTop: 28 }}>Contact</h4>
            <ul><li><a href="#contact">Start a conversation</a></li></ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <nav aria-label="Legal">{legal.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>
        </div>
      </div>
    </footer>
  )
}
