import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { contact } from '../data/content'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#partnership', label: 'Partnership' },
  { href: '#process', label: 'Process' },
  { href: '#industries', label: 'Industries' },
  { href: '#why', label: 'Why Ugnexa' },
  { href: '#faq', label: 'FAQ' },
]

function ThemeToggle({ theme, onToggle }: { theme: 'light' | 'dark'; onToggle: () => void }) {
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  return (
    <button className="nav__theme" onClick={onToggle} aria-label={label} title={label}>
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.4" />
          <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.6 14.2A8.6 8.6 0 0 1 9.8 3.4a8.6 8.6 0 1 0 10.8 10.8Z" />
        </svg>
      )}
    </button>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)} aria-label="Ugnexa Catalyst Technology Group, back to top">
          <span className="nav__mark" aria-hidden="true">
            <img src="/ugnexa-mark-light.png" alt="" className="nav__mark-light" />
            <img src="/ugnexa-mark.png" alt="" className="nav__mark-dark" />
          </span>
          <span className="nav__name">
            <span className="nav__word"><strong>Ugnexa</strong> Catalyst</span>
            <span className="nav__sub">Technology Group</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__end">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <a className="btn btn--primary btn--sm nav__cta" href={contact.calendly} target="_blank" rel="noopener noreferrer">
            Book a consultation
          </a>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`nav__panel ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn--primary" href={contact.calendly} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Book a free consultation
        </a>
        <a className="nav__panel-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
    </header>
  )
}
