import { contact, processStages } from '../data/content'

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>How a project moves from idea to production</h2>
          <p>
            Seven stages, the same on every engagement. The last one feeds the first: what we
            learn in production shapes the next release.
          </p>
        </header>
        <ol className="process__list" data-stagger>
          {processStages.map((s, i) => (
            <li key={s.id} className="step">
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.detail}</p>
            </li>
          ))}
          <li className="step step--cta">
            <h3>Start at step one</h3>
            <p>A free 30-minute call is where we understand the problem.</p>
            <a className="btn btn--primary btn--sm" href={contact.calendly} target="_blank" rel="noopener noreferrer">
              Book a consultation
            </a>
          </li>
        </ol>
      </div>
    </section>
  )
}
