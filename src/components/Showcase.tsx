import { showcaseVideos } from '../data/content'

/**
 * Ugnexa in motion: the two brand spots, framed as player windows in the
 * site's terminal style. Videos load lazily (preload="metadata") and play
 * on demand with native controls.
 */
export default function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="section-head">
        <p className="mono-comment">{'// ugnexa in motion'}</p>
        <h2>Press play.</h2>
        <p className="section-lede">
          Two short spots — who we are, and how a conversation becomes a working system.
        </p>
      </div>

      <div className="showcase__grid reveal-item reveal-stagger">
        {showcaseVideos.map((v) => (
          <figure className="showcase__card" key={v.id}>
            <div className="showcase__bar" aria-hidden="true">
              <span /><span /><span />
              <em>{v.label}</em>
            </div>
            <video
              src={v.src}
              controls
              playsInline
              preload="metadata"
              aria-label={v.title}
            />
            <figcaption>{v.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
