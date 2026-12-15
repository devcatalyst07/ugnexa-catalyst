import { useEffect } from 'react'

/**
 * Fades elements marked with data-reveal into place as they scroll into
 * view. Children of a [data-stagger] parent get increasing delays.
 * Content stays visible without JS; reduced motion is handled in CSS.
 */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js-reveal')
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => {
        const el = child as HTMLElement
        el.dataset.reveal = el.dataset.reveal ?? ''
        el.style.setProperty('--d', `${Math.min(i, 8) * 70}ms`)
      })
    })
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Counts a number up once its element is visible. */
export function countUp(el: HTMLElement, to: number, ms = 1400) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = String(to)
    return
  }
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = String(Math.round(to * eased))
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
