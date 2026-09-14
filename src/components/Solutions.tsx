import { projects } from '../data/content'

/**
 * Build records: structured placeholders for the kinds of systems Ugnexa
 * delivers. Each entry renders from data/content.ts — swap a record for a
 * real case study and the layout takes care of itself.
 */
export default function Solutions() {
  return (
    <section className="solutions" id="work">
      <div className="section-head">
        <p className="mono-comment">{'// solutions'}</p>
        <h2>The systems we're built to deliver.</h2>
        <p className="section-lede">
          Representative builds drawn from our capability set — the record structure below is
          ready to hold real client case studies as they become public.
        </p>
      </div>

      <div className="solutions__grid reveal-item reveal-stagger">
        {projects.map((p, i) => (
          <article className="solutions__record" key={p.id}>
            <header>
              <span className="solutions__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="solutions__category">{p.category}</span>
              <span className="solutions__status">{p.status}</span>
            </header>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="solutions__stack">
              {p.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
