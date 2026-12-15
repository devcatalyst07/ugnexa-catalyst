import { useEffect, useState } from 'react'
import Globe from './Globe'
import { contact, regions } from '../data/content'

function useNow(intervalMs = 20000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

function localTime(now: Date, tz: string) {
  try {
    return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(now)
  } catch {
    return ''
  }
}

export default function Hero() {
  const [focus, setFocus] = useState<string | null>(null)
  const now = useNow()

  return (
    <section className="hero" id="top">
      <div className="hero__globe">
        <Globe focus={focus} />
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">
            Connecting your business to what’s next<span className="hero__cursor" aria-hidden="true">_</span>
          </h1>
          <p className="hero__lede">
            We are a team of 80+ software engineers who design, build, and run the systems
            businesses depend on: custom platforms, web and mobile apps, cloud, and AI. Then we
            stay on as your technology partner.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={contact.calendly} target="_blank" rel="noopener noreferrer">
              Book a free consultation
            </a>
            <a className="btn btn--quiet" href="#services">Explore our services</a>
          </div>
        </div>
      </div>

      <div className="hero__rail">
        <p className="hero__rail-label" id="rail-label">Delivering for clients in six regions</p>
        <ul className="hero__regions" aria-labelledby="rail-label">
          {regions.map((r) => {
            const active = focus === r.id
            return (
              <li key={r.id}>
                <button
                  type="button"
                  className={`region ${active ? 'is-active' : ''} ${r.home ? 'region--home' : ''}`}
                  aria-pressed={active}
                  onClick={() => setFocus(active ? null : r.id)}
                >
                  <span className="region__dot" aria-hidden="true" />
                  <span className="region__name">{r.name}</span>
                  <span className="region__time">
                    {localTime(now, r.tz)} in {r.city}
                    {r.home ? ', HQ' : ''}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
