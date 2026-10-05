import { useEffect, useState } from 'react'
import { stats } from '../data/content'
import { useInView } from '../hooks/useInView'

const COUNT_MS = 1400

/**
 * The scale strip: a dark band of hard numbers right under the hero. The
 * values count up once when the band scrolls into view (skipped for reduced
 * motion), with the 80+ engineers figure as the anchor.
 */
export default function Stats() {
  const { ref, inView } = useInView<HTMLElement>(0.4)
  const [t, setT] = useState(0) // 0 → 1 animation progress

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(1)
      return
    }
    let raf = 0
    const started = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - started) / COUNT_MS, 1)
      setT(1 - Math.pow(1 - p, 3)) // ease-out cubic
      if (p < 1) raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [inView])

  return (
    <section className="stats" ref={ref} aria-label="Ugnexa at a glance">
      <div className="stats__grid">
        {stats.map((s) => (
          <div className="stats__item" key={s.id}>
            <p className="stats__value">
              {Math.round(s.value * t)}
              <span className="stats__suffix">{s.suffix}</span>
            </p>
            <p className="stats__label">{s.label}</p>
            <p className="stats__note">{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
