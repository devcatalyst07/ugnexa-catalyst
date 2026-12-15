import { useEffect, useRef } from 'react'
import { stats } from '../data/content'
import { countUp } from '../hooks/useReveal'

export default function Proof() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => countUp(el, Number(el.dataset.count)))
      io.disconnect()
    }, { threshold: 0.4 })
    io.observe(root)
    return () => io.disconnect()
  }, [])

  return (
    <section className="proof" aria-label="Ugnexa at a glance" ref={ref}>
      <dl className="wrap proof__list">
        {stats.map((s) => (
          <div className="proof__item" key={s.id}>
            <dt>
              <span className="proof__value">
                <span data-count={s.value}>{s.value}</span>{s.suffix}
              </span>
              {s.label}
            </dt>
            <dd>{s.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
