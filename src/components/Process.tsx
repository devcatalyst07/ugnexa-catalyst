import { useState } from 'react'
import { processStages } from '../data/content'
import { useInView } from '../hooks/useInView'

/**
 * The engineering-driven approach as a pipeline that loops: the final stage
 * feeds back into the first. The rail draws itself once when it scrolls into
 * view; stages are explored by selecting them.
 */
export default function Process() {
  const [activeId, setActiveId] = useState(processStages[0].id)
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const active = processStages.find((s) => s.id === activeId) ?? processStages[0]
  const activeIdx = processStages.indexOf(active)

  return (
    <section className="process" id="approach">
      <div className="section-head">
        <p className="mono-comment">{'// how we work'}</p>
        <h2>We don't just take instructions.<br />We engineer outcomes.</h2>
      </div>

      <div ref={ref} className={`process__rail ${inView ? 'is-drawn' : ''}`}>
        <span className="process__line" aria-hidden="true" />
        <div className="process__return" aria-hidden="true">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none">
            <path
              className="process__return-path"
              d="M 994 0 L 994 16 Q 994 32 978 32 L 22 32 Q 6 32 6 16 L 6 0"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            <circle className="process__return-pulse" r="4.5">
              <animateMotion
                dur="7s"
                repeatCount="indefinite"
                path="M 994 0 L 994 16 Q 994 32 978 32 L 22 32 Q 6 32 6 16 L 6 0"
              />
            </circle>
          </svg>
          <em>what we learn feeds the next cycle</em>
        </div>

        <ol className="process__stages">
          {processStages.map((s, i) => (
            <li key={s.id}>
              <button
                className={s.id === activeId ? 'is-active' : ''}
                aria-pressed={s.id === activeId}
                onClick={() => setActiveId(s.id)}
                style={{ transitionDelay: inView ? `${i * 90}ms` : '0ms' }}
              >
                <span className="process__dot" aria-hidden="true" />
                <span className="process__label">{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="process__detail-wrap">
      <div className="process__detail" key={active.id}>
        <p className="process__step">
          stage {activeIdx + 1} of {processStages.length}
        </p>
        <h3>{active.title}</h3>
        <p>{active.detail}</p>
        {activeIdx < processStages.length - 1 ? (
          <button className="process__next" onClick={() => setActiveId(processStages[activeIdx + 1].id)}>
            Next: {processStages[activeIdx + 1].label} <span className="chev" aria-hidden="true">›</span>
          </button>
        ) : (
          <button className="process__next" onClick={() => setActiveId(processStages[0].id)}>
            Back to: {processStages[0].label} <span className="chev chev--loop" aria-hidden="true">↺</span>
          </button>
        )}
      </div>
      </div>
    </section>
  )
}
