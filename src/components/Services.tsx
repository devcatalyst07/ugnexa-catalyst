import { useState } from 'react'
import { services } from '../data/content'

/**
 * The capability registry: a selectable index on the left, live detail on the
 * right. On small screens the same data renders as an accordion — a different
 * layout, not a shrunken one.
 */
export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id)
  const active = services.find((s) => s.id === activeId) ?? services[0]

  return (
    <section className="services" id="services">
      <div className="section-head section-head--onDark">
        <p className="mono-comment">{'// what we can offer'}</p>
        <h2>End-to-end engineering, indexed.</h2>
        <p className="section-lede">
          From understanding a business problem to designing, building, integrating, and
          continuously improving the solution — for startups and established organizations alike.
        </p>
      </div>

      {/* Desktop / tablet: registry layout */}
      <div className="services__registry reveal-item">
        <ul className="services__index" role="tablist" aria-label="Services">
          {services.map((s) => (
            <li key={s.id}>
              <button
                role="tab"
                aria-selected={s.id === activeId}
                className={s.id === activeId ? 'is-active' : ''}
                onClick={() => setActiveId(s.id)}
              >
                <span className="services__num">{s.index}</span>
                <span className="services__name">{s.name}</span>
                <span className="chev" aria-hidden="true">›</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="services__detail" role="tabpanel" key={active.id}>
          <p className="services__detail-index">{active.index}</p>
          <h3>{active.name}</h3>
          <p className="services__summary">{active.summary}</p>
          <ul className="services__items">
            {active.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile: accordion layout */}
      <div className="services__accordion">
        {services.map((s) => {
          const open = s.id === activeId
          return (
            <details
              key={s.id}
              open={open}
              onClick={(e) => {
                e.preventDefault()
                setActiveId(open ? '' : s.id)
              }}
            >
              <summary>
                <span className="services__num">{s.index}</span>
                <span className="services__name">{s.name}</span>
                <span className={`services__plus ${open ? 'is-open' : ''}`} aria-hidden="true">+</span>
              </summary>
              {open && (
                <div className="services__accordion-body">
                  <p className="services__summary">{s.summary}</p>
                  <ul className="services__items">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </details>
          )
        })}
      </div>
    </section>
  )
}
