import { contact, services } from '../data/content'

const company = [
  { href: '#partnership', label: 'Partnership' },
  { href: '#process', label: 'Process' },
  { href: '#platform', label: 'Catalyst workspace' },
  { href: '#blueprint', label: 'System Blueprint' },
  { href: '#industries', label: 'Industries' },
  { href: '#faq', label: 'FAQ' },
]

const connect = [
  { href: contact.calendly, label: 'Book a consultation' },
  { href: contact.linkedin, label: 'LinkedIn' },
  { href: contact.facebook, label: 'Facebook' },
  { href: contact.whatsapp, label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <p className="footer__name">
            <img src="/ugnexa-mark-light.png" alt="" />
            <span><strong>Ugnexa Catalyst</strong> Technology Group</span>
          </p>
          <p>
            Custom business systems, web and mobile platforms, cloud, and AI, built by 80+
            engineers and supported for the long run.
          </p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <nav aria-label="Services">
          <p className="footer__title">Services</p>
          {services.map((s) => <a key={s.id} href="#services">{s.name}</a>)}
        </nav>
        <nav aria-label="Company">
          <p className="footer__title">Company</p>
          {company.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <nav aria-label="Connect">
          <p className="footer__title">Connect</p>
          {connect.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </nav>
      </div>
      <div className="wrap footer__base">
        <p>© {new Date().getFullYear()} Ugnexa Catalyst Technology Group. All rights reserved.</p>
        <p>{contact.slogan}</p>
      </div>
    </footer>
  )
}
