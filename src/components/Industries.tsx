import { industries, projects } from '../data/content'

export default function Industries() {
  return (
    <section className="section industries" id="industries">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>Built for the way your industry works</h2>
          <p>
            Our engineers have built systems for dealerships, insurance, real estate,
            logistics, recruitment, retail, and healthcare. If your business runs on a process,
            we can build around it.
          </p>
        </header>

        <ul className="industries__list" data-stagger>
          {industries.map((i) => <li key={i.id}>{i.label}</li>)}
        </ul>

        <h3 className="industries__sub" data-reveal>The kind of systems we deliver</h3>
        <div className="builds" data-stagger>
          {projects.map((p) => (
            <article className="build" key={p.id}>
              <p className="build__cat">{p.category}</p>
              <h4>{p.title}</h4>
              <p>{p.summary}</p>
              <ul className="build__stack" aria-label="Technology">
                {p.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
