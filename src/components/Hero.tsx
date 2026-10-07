import { useEffect, useState } from 'react'
import { regions } from '../data/content'

const TITLE_A = 'We build the software that '
const TITLE_B = 'runs your business'
const TITLE = TITLE_A + TITLE_B

const TICKER = [
  'Custom systems', 'CRM', 'SaaS platforms', 'E-commerce', 'Booking systems',
  'Logistics', 'Mobile apps', 'PWA', 'Dashboards', 'Automation',
  'API integrations', 'Cloud', 'React', 'Node.js', 'AWS', 'AI integrations',
]

/**
 * The hero emblem: a wireframe globe inside the brand's calibration ring —
 * spinning meridians, pulsing nodes on the regions Ugnexa serves, and data
 * arcs traveling between them. The real mark sits on a hub at the center.
 */
function BrandEmblem() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10)

  // Decorative positions on the front hemisphere (globe: c 230,230 r 150)
  const nodes = [
    { id: 'usa', cx: 150, cy: 198, home: false },
    { id: 'europe', cx: 206, cy: 158, home: false },
    { id: 'asia', cx: 284, cy: 204, home: false },
    { id: 'ph', cx: 302, cy: 256, home: true },
    { id: 'anz', cx: 318, cy: 308, home: false },
  ]

  const links = [
    'M 302 256 Q 220 120 150 198', // PH -> USA
    'M 302 256 Q 268 180 206 158', // PH -> Europe
    'M 284 204 Q 322 252 318 308', // Asia -> ANZ
  ]

  // Static rx fallback for browsers that don't animate geometry props
  const meridians = [150, 112, 64, 20]

  return (
    <div className="hero__emblem">
      <svg className="hero__emblem-svg" viewBox="0 0 460 460" aria-hidden="true">
        <defs>
          <linearGradient id="orbit" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e6fe0" />
            <stop offset="100%" stopColor="#31c4e8" />
          </linearGradient>
        </defs>

        {/* calibration ring */}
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

        {/* orbits */}
        <g className="hero__orbit hero__orbit--a">
          <circle cx="230" cy="230" r="192" fill="none" stroke="url(#orbit)" strokeWidth="3"
            strokeLinecap="round" strokeDasharray="120 1086" />
        </g>
        <g className="hero__orbit hero__orbit--b">
          <circle cx="230" cy="230" r="176" fill="none" stroke="var(--green)" strokeWidth="2.5"
            strokeLinecap="round" strokeDasharray="34 1071" strokeOpacity="0.85" />
        </g>

        {/* globe wireframe */}
        <circle className="hero__globe-outline" cx="230" cy="230" r="150" />
        {/* latitudes (chords of the r=150 sphere) */}
        <g className="hero__globe-lat">
          <line x1="118" y1="130" x2="342" y2="130" />
          <line x1="89" y1="180" x2="371" y2="180" />
          <line x1="80" y1="230" x2="380" y2="230" />
          <line x1="89" y1="280" x2="371" y2="280" />
          <line x1="118" y1="330" x2="342" y2="330" />
        </g>
        {/* meridians — rx animates in CSS for the spin illusion */}
        {meridians.map((rx, i) => (
          <ellipse
            key={rx}
            className="hero__meridian"
            cx="230" cy="230" rx={rx} ry="150"
            style={{ animationDelay: `${-i * 3}s` }}
          />
        ))}

        {/* data arcs between regions */}
        {links.map((d, i) => (
          <g key={d}>
            <path className="hero__link" d={d} style={{ animationDelay: `${-i * 0.5}s` }} />
            <circle className="hero__link-pulse" r="3">
              <animateMotion dur={`${5 + i * 1.4}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        ))}

        {/* region nodes */}
        {nodes.map((n, i) => (
          <g key={n.id}>
            <circle
              className="hero__node-ping"
              cx={n.cx} cy={n.cy} r="5"
              style={{ animationDelay: `${i * 0.5}s`, stroke: n.home ? 'var(--green)' : 'var(--cyan)' }}
            />
            <circle
              className="hero__node"
              cx={n.cx} cy={n.cy} r={n.home ? 5 : 4}
              style={{ fill: n.home ? 'var(--green)' : 'var(--cyan)' }}
            />
          </g>
        ))}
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
    }, 34)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero" id="top">
      <span className="frame frame--tl" aria-hidden="true" />
      <span className="frame frame--br" aria-hidden="true" />
      <span className="hero__scan" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="mono-comment">{'/* custom systems · web & mobile · cloud */'}</p>
          <h1 className="hero__title" aria-label={TITLE}>
            {/* ghost reserves the final layout so typing never shifts content */}
            <span className="hero__title-ghost" aria-hidden="true">
              {TITLE_A}
              <span className="hero__title-accent">{TITLE_B}</span>_
            </span>
            <span className="hero__title-live" aria-hidden="true">
              {typed.slice(0, TITLE_A.length)}
              <span className="hero__title-accent">{typed.slice(TITLE_A.length)}</span>
              <span className="cursor">_</span>
            </span>
          </h1>
          <p className="hero__lede">
            Ugnexa Catalyst Technology Group is a software and technology company with a team of
            more than 80 software engineers. We design and build custom systems around the way
            your business actually operates — without the traditional software-firm price tag —
            and we stay as your long-term technology partner.
          </p>
          <div className="hero__actions">
            <a className="btn btn--solid" href="#contact">Start a conversation</a>
            <a className="btn btn--ghost" href="#partnership">
              See what's included <span className="chev" aria-hidden="true">›</span>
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
