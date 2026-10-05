import { perks, perksFootnote } from '../data/content'

/**
 * The commercial heart of the site: what a 2-year Ugnexa agreement includes.
 * Six inclusion cards, with the free public website visually promoted as the
 * headline bonus.
 */
export default function Partnership() {
  return (
    <section className="partnership" id="partnership">
      <div className="section-head">
        <p className="mono-comment">{'// the ugnexa partnership'}</p>
        <h2>One agreement.<br />A complete technology team.</h2>
        <p className="section-lede">
          Most firms hand over a build, then invoice for everything that comes after. A Ugnexa
          partnership is structured differently — a 2-year agreement that includes far more than
          the system itself.
        </p>
      </div>

      <div className="partnership__grid reveal-item reveal-stagger">
        {perks.map((p) => (
          <article
            key={p.id}
            className={`perk ${p.highlight ? 'perk--highlight' : ''}`}
          >
            <p className="perk__tag">
              <span className="tick" aria-hidden="true">›</span>
              {p.highlight ? 'free with your agreement' : 'included'}
            </p>
            <h3>{p.title}</h3>
            <p className="perk__detail">{p.detail}</p>
          </article>
        ))}
      </div>

      <p className="partnership__footnote">{`/* ${perksFootnote} */`}</p>
    </section>
  )
}
