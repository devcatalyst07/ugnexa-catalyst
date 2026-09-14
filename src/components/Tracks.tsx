import { tracks } from '../data/content'

/**
 * Three entry points into working with Ugnexa, drawn as branches from a
 * single junction — wherever an organization is, there is a path.
 */
export default function Tracks() {
  return (
    <section className="tracks" id="partners">
      <div className="section-head">
        <p className="mono-comment">{'// startups & businesses'}</p>
        <h2>Wherever you are, there's a path.</h2>
      </div>

      <div className="tracks__diagram reveal-item">
        <div className="tracks__origin">
          <span className="tracks__origin-node" aria-hidden="true" />
          <p>Your organization<br /><em>today</em></p>
        </div>

        <div className="tracks__branches">
          {tracks.map((t) => (
            <article className="tracks__branch" key={t.id}>
              <span className="tracks__connector" aria-hidden="true" />
              <h3>{t.audience}</h3>
              <p className="tracks__situation">{t.situation}</p>
              <p className="tracks__outcome">
                <span className="chev" aria-hidden="true">›</span>
                {t.outcome}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
