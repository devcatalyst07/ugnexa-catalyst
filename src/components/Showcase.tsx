import { useRef, useState } from 'react'
import { contact, showcaseVideos } from '../data/content'

function Film({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const poster = src.replace(/\.mp4$/, '.jpg')

  return (
    <figure className={`film ${playing ? 'is-playing' : ''}`}>
      <div className="film__frame">
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={playing}
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onEnded={() => setPlaying(false)}
          aria-label={title}
        />
        {!playing && (
          <button
            type="button"
            className="film__play"
            onClick={() => ref.current?.play()}
            aria-label={`Play film: ${title}`}
          >
            <span className="film__play-icon"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>
            <span className="film__play-label">Play film</span>
          </button>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  )
}

export default function Showcase() {
  return (
    <section className="films" id="films">
      <div className="wrap films__grid">
        <div className="films__copy" data-reveal>
          <h2>See how we think about technology</h2>
          <p>
            Two short films: who we are, and how a conversation about your business becomes a
            working system.
          </p>
          <a className="btn btn--primary" href={contact.calendly} target="_blank" rel="noopener noreferrer">
            Book a free consultation
          </a>
        </div>
        <div className="films__row" data-stagger>
          {showcaseVideos.map((v) => <Film key={v.id} src={v.src} title={v.title} />)}
        </div>
      </div>
    </section>
  )
}
