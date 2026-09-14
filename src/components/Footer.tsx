import { contact, services } from '../data/content'

const companyLinks = [
  { href: '#about', label: 'About' },
  { href: '#founders', label: 'The founders' },
  { href: '#mission', label: 'Mission & vision' },
  { href: '#approach', label: 'How we work' },
  { href: '#platform', label: 'Client workspace' },
  { href: '#why', label: 'Why Ugnexa' },
  { href: '#contact', label: 'Contact' },
]

const socialLinks = [
  {
    href: 'https://www.linkedin.com/company/ugnexa-catalyst-technology-group',
    label: 'LinkedIn',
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
            A software and technology company founded by experienced engineers — delivering
            engineering-driven solutions that help organizations innovate, modernize, and grow.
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
          {services.slice(0, 6).map((s) => (
            <a key={s.id} href="#services">{s.name}</a>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Connect">
          <p className="footer__col-title">Connect</p>
          {socialLinks.map((l) => (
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
