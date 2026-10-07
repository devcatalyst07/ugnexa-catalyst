import { useEffect, useState } from 'react'
import { useTheme } from '../hooks/useTheme'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#partnership', label: 'Partnership' },
  { href: '#blueprint', label: 'Blueprint' },
  { href: '#industries', label: 'Industries' },
  { href: '#why', label: 'Why Ugnexa' },
]

function ThemeToggle({ theme, onToggle }: { theme: 'light' | 'dark'; onToggle: () => void }) {
  return (
    <button
      className="nav__theme"
      onClick={onToggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
    >
      {theme === 'dark' ? (
        /* sun */
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.4" />
          <path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
        </svg>
      ) : (
        /* moon */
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

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <img src="/ugnexa-icon-transparent.png" alt="" className="nav__mark" />
          <span className="nav__name">
            <strong>UGNEXA</strong> <em>CATALYST</em>
            <span className="nav__sub">Technology Group</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <ThemeToggle theme={theme} onToggle={toggle} />

        <a className="nav__cta" href="#contact">
          Start a conversation
        </a>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`nav__panel ${open ? 'is-open' : ''}`}>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} style={{ transitionDelay: `${i * 35}ms` }} onClick={() => setOpen(false)}>
              <span className="nav__panel-index">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav__panel-contact" onClick={() => setOpen(false)}>
            <span className="nav__panel-index">{'>'}</span>
            Start a conversation
          </a>
        </nav>
        <p className="nav__panel-slogan">{'/* engineering change through technology */'}</p>
      </div>
    </header>
  )
}
