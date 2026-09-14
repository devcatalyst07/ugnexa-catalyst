import { useEffect, useState } from 'react'
import { regions } from '../data/content'

const TITLE = 'Engineering change through technology'

const TICKER = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'SQL', 'MongoDB',
  'AWS', 'Cloud', 'PWA', 'AI integrations', 'Automation', 'SaaS', 'System integration',
]

/**
 * The hero emblem: the real Ugnexa mark at the center of the brand's
 * calibration ring, with two thin gradient orbits slowly circling it.
 */
function BrandEmblem() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10)

  return (
    <div className="hero__emblem">
      <svg className="hero__emblem-svg" viewBox="0 0 460 460" aria-hidden="true">
        <defs>
          <linearGradient id="orbit" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e6fe0" />
            <stop offset="100%" stopColor="#31c4e8" />
          </linearGradient>
        </defs>
        <g stroke="var(--line-strong)">
          {ticks.map((a) => (
            <line
              key={a}
              x1="230" y1="14" x2="230" y2={a % 90 === 0 ? 30 : 24}
              transform={`rotate(${a} 230 230)`}
              strokeWidth={a % 90 === 0 ? 2 : 1}
            />
          ))}
        </g>
        <circle cx="230" cy="230" r="216" fill="none" stroke="var(--line)" strokeWidth="1" />
        <g className="hero__orbit hero__orbit--a">
          <circle cx="230" cy="230" r="192" fill="none" stroke="url(#orbit)" strokeWidth="3"
            strokeLinecap="round" strokeDasharray="120 1086" />
        </g>
        <g className="hero__orbit hero__orbit--b">
          <circle cx="230" cy="230" r="176" fill="none" stroke="var(--green)" strokeWidth="2.5"
            strokeLinecap="round" strokeDasharray="34 1071" strokeOpacity="0.85" />
        </g>
      </svg>
      <img
        className="hero__logo"
        src="/ugnexa-icon-transparent.png"
        alt="Ugnexa Catalyst Technology Group mark"
      />
    </div>
  )
}

export default function Hero() {
  const [typed, setTyped] = useState('')

  // Type the headline once on load; reduced motion gets the full line instantly.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(TITLE)
      return
    }
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setTyped(TITLE.slice(0, i))
      if (i >= TITLE.length) window.clearInterval(timer)
    }, 38)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero" id="top">
      <span className="frame frame--tl" aria-hidden="true" />
      <span className="frame frame--br" aria-hidden="true" />
      <span className="hero__scan" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="mono-comment">{'/* software, systems, transformation */'}</p>
          <h1 className="hero__title" aria-label={TITLE}>
            {/* ghost reserves the final layout so typing never shifts content */}
            <span className="hero__title-ghost" aria-hidden="true">{TITLE}_</span>
            <span className="hero__title-live" aria-hidden="true">
              {typed}
              <span className="cursor">_</span>
            </span>
          </h1>
          <p className="hero__lede">
            Ugnexa Catalyst Technology Group is a software and technology company founded by
            experienced engineers. We turn real-world business challenges into reliable,
            scalable systems — and we stay to keep them improving.
          </p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#contact">Start a conversation</a>
            <a className="btn btn--ghost" href="#work">
              See what we build <span className="chev" aria-hidden="true">›</span>
            </a>
          </div>
          <p className="hero__regions">
            <span className="hero__regions-label">Working with organizations across</span>
            {regions.join('  /  ')}
          </p>
        </div>

        <div className="hero__visual">
          <BrandEmblem />
        </div>
      </div>

      {/* endless capability ticker — duplicated track for a seamless loop */}
      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>
              {t}
              <em className="hero__ticker-sep">›</em>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
