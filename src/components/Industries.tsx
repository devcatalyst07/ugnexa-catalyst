import { industries } from '../data/content'

/**
 * Industries as an indexed grid — the breadth is the message. Closes with the
 * real positioning line: the business problem matters, not the industry.
 */
export default function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="section-head">
        <p className="mono-comment">{'// industries'}</p>
        <h2>Shaped by your process,<br />whatever your industry.</h2>
      </div>

      <ul className="industries__grid reveal-item reveal-stagger">
        {industries.map((ind) => (
          <li className="industries__cell" key={ind.id}>
            <span className="industries__chev" aria-hidden="true">›</span>
            <span className="industries__label">{ind.label}</span>
          </li>
        ))}
      </ul>

      <p className="industries__claim reveal-item">
        What matters isn't the industry — <strong>it's the business problem.</strong>
      </p>
    </section>
  )
}
