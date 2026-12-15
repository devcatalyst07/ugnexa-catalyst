import { blueprint, contact } from '../data/content'

export default function Blueprint() {
  return (
    <section className="section blueprint" id="blueprint">
      <div className="wrap blueprint__grid">
        <div className="blueprint__copy" data-reveal>
          <h2>Not sure what to build yet? Start with a System Blueprint.</h2>
          <p>
            A structured discovery engagement that turns how your business works into a
            technology plan: features, user roles, architecture, MVP scope, and a roadmap. No
            technical vocabulary needed.
          </p>
          <ol className="blueprint__steps" data-stagger>
            {blueprint.steps.map((s) => (
              <li key={s.id}>
                <span className="blueprint__num">{s.num}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <a className="btn btn--primary" href={contact.calendly} target="_blank" rel="noopener noreferrer">
            Book your discovery call
          </a>
        </div>

        <aside data-reveal className="blueprint__doc" aria-label="What your blueprint includes">
          <div className="blueprint__doc-head">
            <img src="/ugnexa-mark.png" alt="" />
            <div>
              <p className="blueprint__doc-title">System Blueprint</p>
              <p className="blueprint__doc-sub">Prepared for your business</p>
            </div>
          </div>
          <ul>
            {blueprint.deliverables.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </aside>
      </div>
    </section>
  )
}
