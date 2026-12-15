import { perks, perksFootnote } from '../data/content'

export default function Partnership() {
  const [lead, ...rest] = perks
  return (
    <section className="section partnership" id="partnership">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>Every engagement is a two-year partnership</h2>
          <p>
            We don’t hand over a system and disappear. Your agreement keeps the same team
            improving, supporting, and extending what we built together.
          </p>
        </header>

        <div className="partnership__grid">
          <article className="partnership__lead" data-reveal>
            <svg className="partnership__art" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="96" />
              <ellipse cx="100" cy="100" rx="44" ry="96" />
              <ellipse cx="100" cy="100" rx="80" ry="96" />
              <path d="M4 100h192M18 52h164M18 148h164" />
            </svg>
            <p className="partnership__badge">Included with your system</p>
            <h3>{lead.title}</h3>
            <p>{lead.detail}</p>
          </article>
          <ul className="partnership__list" data-stagger>
            {rest.map((p) => (
              <li key={p.id} className="perk">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="footnote">{perksFootnote}</p>
      </div>
    </section>
  )
}
