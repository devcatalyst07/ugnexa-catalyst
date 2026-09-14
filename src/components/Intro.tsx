export default function Intro() {
  return (
    <section className="intro" id="about">
      <div className="section-head">
        <p className="mono-comment">{'// who we are'}</p>
        <h2>Founded by engineers.<br />Built for business.</h2>
      </div>

      <div className="intro__grid reveal-item">
        <div className="intro__statement">
          <p>
            Great software is more than code. It is engineering applied with purpose —
            built around people, processes, and measurable business outcomes.
          </p>
        </div>

        <div className="intro__body">
          <p>
            Ugnexa was established to make high-quality software engineering accessible to
            startups, growing businesses, and established organizations alike. Our capabilities
            span custom software, SaaS platforms, web and mobile applications, AI, automation,
            system integration, and enterprise solutions.
          </p>
          <p>
            We do not believe technology should exist simply because it is new. Technology
            should solve problems, improve experiences, create opportunities, and deliver
            meaningful value — and we hold our own work to that standard.
          </p>

          <ul className="intro__beliefs">
            <li>
              <span className="tick" aria-hidden="true">›</span>
              We understand the people who will use the software.
            </li>
            <li>
              <span className="tick" aria-hidden="true">›</span>
              We understand the business behind it.
            </li>
            <li>
              <span className="tick" aria-hidden="true">›</span>
              We take ownership of the results.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
