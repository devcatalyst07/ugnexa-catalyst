import { blueprint, contact } from '../data/content'

const exampleFlow = [
  { label: 'New order', auto: false },
  { label: 'Auto-assign', auto: true },
  { label: 'Approval', auto: false },
  { label: 'Invoice', auto: true },
  { label: 'Notify customer', auto: true },
]

/**
 * The productized planning service: Business Technology Discovery & System
 * Blueprint. Discovery steps, the ten blueprint deliverables, and a direct
 * Calendly booking CTA — drawn as a technical drawing, crosshairs included.
 */
export default function Blueprint() {
  return (
    <section className="blueprint" id="blueprint">
      <span className="blueprint__cross blueprint__cross--tl" aria-hidden="true" />
      <span className="blueprint__cross blueprint__cross--br" aria-hidden="true" />

      <div className="section-head">
        <p className="mono-comment">{'// a planning service by ugnexa catalyst'}</p>
        <h2>
          Business Technology Discovery &amp;{' '}
          <span className="grad-text">System Blueprint</span>
          <span className="cursor" aria-hidden="true">_</span>
        </h2>
        <p className="section-lede">
          Your business may not need another tool. <strong>It may need the right system.</strong>{' '}
          A structured planning engagement that turns the way you work into a build-ready
          technology plan.
        </p>
        <ul className="blueprint__tags" aria-label="What this service is">
          {blueprint.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      {/* how it works */}
      <ol className="blueprint__steps reveal-item reveal-stagger">
        {blueprint.steps.map((s) => (
          <li className="blueprint__step" key={s.id}>
            <span className="blueprint__step-num" aria-hidden="true">{s.num}</span>
            <h3>{s.title}</h3>
            <p>{s.detail}</p>
            <span className="blueprint__step-arrow" aria-hidden="true">›</span>
          </li>
        ))}
      </ol>
      <p className="blueprint__steps-note">
        Simple for you. Structured by us. <em>One engagement — from conversation to blueprint.</em>
      </p>

      {/* example workflow — the diagram the blueprint produces */}
      <div className="blueprint__flow reveal-item" role="img" aria-label="Example automated workflow: new order, auto-assign, approval, invoice, notify customer">
        <p className="blueprint__flow-label">{'// example workflow — order fulfillment'}</p>
        <div className="blueprint__flow-rail">
          <span className="blueprint__flow-line" aria-hidden="true" />
          <span className="blueprint__flow-pulse" aria-hidden="true" />
          <ol>
            {exampleFlow.map((n) => (
              <li key={n.label} className={n.auto ? 'is-auto' : ''}>
                {n.auto && <span className="blueprint__bolt" aria-hidden="true">⚡</span>}
                {n.label}
              </li>
            ))}
          </ol>
        </div>
        <p className="blueprint__flow-note">
          <span className="blueprint__bolt" aria-hidden="true">⚡</span> = automated by your system
        </p>
      </div>

      {/* the deliverables document */}
      <div className="blueprint__doc reveal-item">
        <header className="blueprint__doc-head">
          <div>
            <h3>System Blueprint</h3>
            <p>prepared by Ugnexa Catalyst Technology Group</p>
          </div>
          <span className="blueprint__doc-count">10 deliverables</span>
        </header>
        <ul className="blueprint__doc-list">
          {blueprint.deliverables.map((d, i) => (
            <li key={d}>
              <span className="blueprint__check" aria-hidden="true">✓</span>
              <div>
                <strong>{d}</strong>
                <em>section {String(i + 1).padStart(2, '0')}</em>
              </div>
            </li>
          ))}
        </ul>
        <p className="blueprint__doc-note">
          Delivered as a working document your team — or any dev team — can build from.
        </p>
      </div>

      {/* booking CTA */}
      <div className="blueprint__cta reveal-item">
        <p className="blueprint__cta-ask">Ready to talk about what you want to build?</p>
        <a
          className="btn btn--solid btn--onDark"
          href={contact.calendly}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a 30-minute consultation <span className="chev" aria-hidden="true">›</span>
        </a>
        <p className="blueprint__cta-sub">
          Free to book · plain-language conversation · no tech specs needed
        </p>
      </div>
    </section>
  )
}