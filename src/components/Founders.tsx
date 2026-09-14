import { useEffect, useState } from 'react'
import { founders, type Founder } from '../data/content'

/**
 * The founders: uniform elevated cards with tall portraits, and a modal for
 * each full profile — opened from the card, closed by button, backdrop, or Esc.
 */
export default function Founders() {
  const [selected, setSelected] = useState<Founder | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section className="founders" id="founders">
      <div className="section-head">
        <p className="mono-comment">{'// the founders'}</p>
        <h2>Different disciplines.<br />One engineering foundation.</h2>
        <p className="section-lede">
          Ugnexa was founded by experienced software engineers and technology professionals —
          each bringing a different area of expertise, so we can approach software through
          architecture, infrastructure, product development, technical operations, education,
          and business requirements, not just code.
        </p>
      </div>

      <div className="founders__grid reveal-item reveal-stagger">
        {founders.map((f) => (
          <article className="founders__card" key={f.id}>
            <div className="founders__photo">
              <span className="founders__bracket founders__bracket--tl" aria-hidden="true" />
              <span className="founders__bracket founders__bracket--br" aria-hidden="true" />
              <img src={f.photo} alt={`Portrait of ${f.name}`} loading="lazy" />
            </div>

            <h3>{f.name}</h3>
            <p className="founders__role">{f.role}</p>
            <p className="founders__summary">{f.summary}</p>

            <ul className="founders__focus">
              {f.focus.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <button className="founders__toggle" onClick={() => setSelected(f)}>
              Full profile <span className="founders__toggle-mark" aria-hidden="true">+</span>
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} — full profile`}
          onClick={() => setSelected(null)}
        >
          <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={() => setSelected(null)} aria-label="Close profile">
              ×
            </button>
            <div className="modal__media">
              <img src={selected.photo} alt={`Portrait of ${selected.name}`} />
            </div>
            <div className="modal__body">
              <p className="modal__eyeline">{'// full profile'}</p>
              <h3>{selected.name}</h3>
              <p className="modal__role">{selected.role}</p>
              <p className="modal__summary">{selected.summary}</p>
              {selected.bio.map((para, i) => (
                <p className="modal__para" key={i}>{para}</p>
              ))}
              <ul className="modal__focus">
                {selected.focus.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
