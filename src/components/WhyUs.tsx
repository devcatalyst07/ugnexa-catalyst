import { differentiators, tracks } from '../data/content'

export default function WhyUs() {
  return (
    <section className="section why" id="why">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>Why businesses choose Ugnexa as their tech partner</h2>
          <p>
            The capability of a large software firm, the attention of a dedicated team, and a
            cost you can plan around.
          </p>
        </header>

        <dl className="why__grid" data-stagger>
          {differentiators.map((d) => (
            <div key={d.id}>
              <dt>{d.term}</dt>
              <dd>{d.description}</dd>
            </div>
          ))}
        </dl>

        <div className="tracks">
          <h3 className="tracks__title" data-reveal>Wherever your business is today</h3>
          <div className="tracks__grid" data-stagger>
            {tracks.map((t) => (
              <article className="track" key={t.id}>
                <h4>{t.audience}</h4>
                <p className="track__situation">{t.situation}</p>
                <p className="track__outcome">{t.outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
