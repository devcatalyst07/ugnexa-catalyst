import { useEffect, useState } from 'react'
import { contact } from '../data/content'
import { useInView } from '../hooks/useInView'

const PROMPT = 'tell us what you want to build'

/**
 * The CTA as a terminal prompt — the site's one typed moment. The line types
 * itself when the section scrolls into view (skipped for reduced motion).
 */
export default function CTA() {
  const { ref, inView } = useInView<HTMLElement>(0.4)
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setTyped(PROMPT)
      return
    }
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setTyped(PROMPT.slice(0, i))
      if (i >= PROMPT.length) window.clearInterval(timer)
    }, 45)
    return () => window.clearInterval(timer)
  }, [inView])

  return (
    <section className="cta" id="contact" ref={ref}>
      <span className="frame frame--tl frame--light" aria-hidden="true" />
      <span className="frame frame--br frame--light" aria-hidden="true" />

      <div className="cta__terminal">
        <div className="cta__bar" aria-hidden="true">
          <span /><span /><span />
          <em>ugnexa — new-project</em>
        </div>
        <div className="cta__body">
          <p className="cta__line cta__line--dim">{'# a manual process, a system to modernize, an idea to launch,'}</p>
          <p className="cta__line cta__line--dim">{'# or a partnership worth exploring — we\u2019d like to hear it.'}</p>
          <p className="cta__line">
            <span className="cta__prompt" aria-hidden="true">{'>'}</span> {typed}
            <span className="cursor" aria-hidden="true">_</span>
          </p>
        </div>
      </div>

      <div className="cta__actions">
        <a className="btn btn--solid btn--onDark" href={`mailto:${contact.email}`}>
          Start a conversation
        </a>
        <a className="cta__email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
      </div>
      <p className="cta__reassure">
        No pitch decks required. Describe the problem in your own words — understanding it is
        the first stage of how we work.
      </p>
    </section>
  )
}
