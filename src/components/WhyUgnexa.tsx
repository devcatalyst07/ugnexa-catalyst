import { differentiators } from '../data/content'

/**
 * Differentiators as a centered grid of principle cards — each with a
 * gradient signal line and the catalyst chevron mark.
 */
export default function WhyUgnexa() {
  return (
    <section className="why" id="why">
      <div className="section-head section-head--onDark">
        <p className="mono-comment">{'// why ugnexa'}</p>
        <h2>Confidence, without the claims.</h2>
      </div>

      <div className="why__grid reveal-item reveal-stagger">
        {differentiators.map((d) => (
          <article className="why__card" key={d.id}>
            <span className="why__mark" aria-hidden="true">›</span>
            <h3>{d.term}</h3>
            <p>{d.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
