import { techLayers } from '../data/content'

export default function TechStack() {
  return (
    <section className="section stack" id="technology">
      <div className="wrap">
        <header className="section__head section__head--split" data-reveal>
          <h2>A modern stack, chosen for the long run</h2>
          <p>
            We pick proven technology your system can grow on, and keep each layer secure,
            monitored, and maintainable.
          </p>
        </header>
        <ul className="stack__layers" data-stagger>
          {techLayers.map((l) => (
            <li className="layer" key={l.id}>
              <div className="layer__text">
                <h3>{l.name}</h3>
                <p>{l.role}</p>
              </div>
              <ul className="layer__items">
                {l.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
