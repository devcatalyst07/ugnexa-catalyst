import { contact, services } from '../data/content'

const icons: Record<string, JSX.Element> = {
  'custom-systems': <path d="M4 5h7v6H4zM13 5h7v3h-7zM13 10h7v9h-7zM4 13h7v6H4z" />,
  'web-software': <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M9 21h6" /></>,
  ecommerce: <><path d="M4 5h2l2 10h10l2-7H7.5" /><circle cx="10" cy="19" r="1.3" /><circle cx="17" cy="19" r="1.3" /></>,
  mobile: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
  'cloud-infrastructure': <path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z" />,
  'ai-integration': <><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><rect x="7" y="7" width="10" height="10" rx="2.5" /><path d="M10 12h4M12 10v4" /></>,
}

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>What we build for your business</h2>
          <div>
            <p>
              Six practices, one engineering team. Most clients start with one system and grow
              into the rest as the business does.
            </p>
            <a className="link" href={contact.calendly} target="_blank" rel="noopener noreferrer">
              Talk to us about your project
            </a>
          </div>
        </header>

        <div className="services__grid" data-stagger>
          {services.map((s) => (
            <article key={s.id} className="svc">
              <div className="svc__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                  {icons[s.id]}
                </svg>
              </div>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <ul className="svc__items">
                {s.items.slice(0, 5).map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
