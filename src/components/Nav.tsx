import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#approach', label: 'Approach' },
  { href: '#technology', label: 'Technology' },
  { href: '#work', label: 'Work' },
  { href: '#why', label: 'Why Ugnexa' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
