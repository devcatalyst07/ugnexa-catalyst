import { contact, services } from '../data/content'

const companyLinks = [
  { href: '#about', label: 'About' },
  { href: '#partnership', label: 'The partnership' },
  { href: '#blueprint', label: 'System Blueprint' },
  { href: '#approach', label: 'How we work' },
  { href: '#platform', label: 'Catalyst workspace' },
  { href: '#industries', label: 'Industries' },
  { href: '#founders', label: 'The founders' },
  { href: '#contact', label: 'Contact' },
]

const connectLinks = [
  {
    href: 'https://calendly.com/rj-turingan-ugnexa-catalyst/30min',
    label: 'Book a consultation',
  },
  {
    href: 'https://www.linkedin.com/company/ugnexa-catalyst-technology-group',
    label: 'LinkedIn',
  },
  {
    href: 'https://www.facebook.com/profile.php?id=61594116821394',
    label: 'Facebook',
  },
  {
    href: 'https://wa.me/639682185957',
    label: 'WhatsApp: +63 968 218 5957',
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img src="/ugnexa-icon-transparent.png" alt="Ugnexa Catalyst Technology Group mark" />
          <p className="footer__name">
            <strong>UGNEXA</strong> <em>CATALYST</em>
            <span>Technology Group</span>
          </p>
          <p className="footer__desc">
            A software and technology company with 80+ engineers — building custom systems,
            web and mobile platforms, and long-term technology partnerships for startups,
            growing businesses, and established organizations.
          </p>
          <a className="footer__email" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>

        <nav className="footer__col" aria-label="Company">
          <p className="footer__col-title">Company</p>
          {companyLinks.map((l) => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Services">
          <p className="footer__col-title">Services</p>
          {services.map((s) => (
            <a key={s.id} href="#services">{s.name}</a>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Connect">
          <p className="footer__col-title">Connect</p>
          {connectLinks.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer__base">
        <p className="mono-comment">{`/* ${contact.slogan.toLowerCase()} */`}</p>
        <p>© {new Date().getFullYear()} Ugnexa Catalyst Technology Group. All rights reserved.</p>
      </div>
    </footer>
  )
}
