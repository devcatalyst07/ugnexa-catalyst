import { useEffect, useRef, useState } from 'react'
import { contact, showcaseVideos } from '../data/content'

type FilmState = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

function Film({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<FilmState>('idle')
  const [hasPlayed, setHasPlayed] = useState(false)
  const poster = src.replace(/\.mp4$/, '.jpg')
  const started = state !== 'idle'

  // Only one film plays at a time: pause this one when another starts.
  useEffect(() => {
    const onOther = (e: Event) => {
      const v = ref.current
      if (v && e.target !== v && !v.paused) v.pause()
    }
    document.addEventListener('play', onOther, true)
    return () => document.removeEventListener('play', onOther, true)
  }, [])

  const start = async () => {
    const v = ref.current
    if (!v) return
    setState('loading')
    try {
      await v.play()
    } catch (err) {
      // An aborted play (e.g. paused before it began) is not a failure.
      if ((err as DOMException)?.name !== 'AbortError') setState('error')
    }
  }

  const retry = () => {
    const v = ref.current
    if (!v) return
    v.load()
    start()
  }

  return (
    // The figure's className must stay static: the scroll-reveal hook adds an
    // `is-in` class to it, and a React re-render would wipe that class and
    // hide the whole card. Playback state lives on the inner frame instead.
    <figure className="film">
      <div className={`film__frame film__frame--${state}`}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={started && state !== 'error'}
          playsInline
          preload="metadata"
          onWaiting={() => setState((s) => (s === 'idle' ? s : 'loading'))}
          onPlaying={() => { setHasPlayed(true); setState('playing') }}
          onPause={() => setState((s) => (s === 'error' ? s : 'paused'))}
          onEnded={() => { setHasPlayed(false); setState('idle') }}
          onError={() => setState((s) => (s === 'idle' ? s : 'error'))}
          aria-label={title}
        />

        {/* Poster image stays on top until the first frame is actually playing. */}
        {(state === 'idle' || (state === 'loading' && !hasPlayed)) && (
          <img className="film__poster" src={poster} alt="" aria-hidden="true" />
        )}

        {state === 'idle' && (
          <button
            type="button"
            className="film__play"
            onClick={start}
            aria-label={`Play film: ${title}`}
          >
            <span className="film__play-icon"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>
            <span className="film__play-label">Play film</span>
          </button>
        )}

        {state === 'loading' && <span className="film__spinner" role="status" aria-label="Loading film" />}

        {state === 'error' && (
          <div className="film__error" role="alert">
            <p>This film couldn’t load.</p>
            <button type="button" className="btn btn--quiet" onClick={retry}>Try again</button>
          </div>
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
