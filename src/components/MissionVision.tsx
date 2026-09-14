/**
 * Mission and Vision presented as two points on one axis — where the company
 * stands today and where it is headed — rather than as parallel text cards.
 */
export default function MissionVision() {
  return (
    <section className="mv" id="mission">
      <div className="section-head">
        <p className="mono-comment">{'// direction of travel'}</p>
        <h2>One axis, two points.</h2>
      </div>

      <div className="mv__axis" aria-hidden="true">
        <span className="mv__axis-node" />
        <span className="mv__axis-line" />
        <span className="mv__axis-arrow">›</span>
      </div>

      <div className="mv__grid reveal-item">
        <article className="mv__block mv__block--mission">
          <p className="mv__marker">mission — where we stand</p>
          <h3>
            Engineer meaningful technology that helps businesses innovate, operate better,
            and grow sustainably.
          </h3>
          <p>
            We combine engineering expertise, product thinking, responsible innovation, and a
            deep understanding of business requirements to create solutions that are practical,
            dependable, secure, and built around measurable outcomes. And we invest in the
            people behind the technology — creating room for engineers and aspiring developers
            to learn, contribute, and grow through meaningful work.
          </p>
        </article>

        <article className="mv__block mv__block--vision">
          <p className="mv__marker">vision — where we're headed</p>
          <h3>
            A trusted global technology partner, recognized for engineering excellence and
            technology that creates lasting value.
          </h3>
          <p>
            We envision a future where organizations of any size can access capable technology
            expertise and compete in a digital world — with Ugnexa as a partner across the
            Philippines, Australia &amp; New Zealand, Asia, the USA, and Europe. Not simply a
            larger software company, but one where excellence, integrity, continuous learning,
            and respect for people stay at the center.
          </p>
        </article>
      </div>
    </section>
  )
}
