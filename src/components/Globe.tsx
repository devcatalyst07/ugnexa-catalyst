import { useEffect, useRef } from 'react'
import createGlobe from 'cobe'
import { regions } from '../data/content'

type RGB = [number, number, number]

const BLUE: RGB = [0.12, 0.44, 0.88]
const CYAN: RGB = [0.09, 0.68, 0.86]
const GREEN: RGB = [0.15, 0.64, 0.3]
const WHITE: RGB = [0.92, 0.96, 1]

const home = regions.find((r) => r.home)!

/** Angles that put a lat/lng at the front-centre of the globe. */
function anglesFor([lat, lng]: [number, number]): [number, number] {
  return [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180]
}

const TAU = Math.PI * 2

/** Shortest signed angular distance from a to b. */
function angleDelta(a: number, b: number) {
  return ((((b - a) % TAU) + TAU * 1.5) % TAU) - TAU / 2
}

interface Props {
  /** Region the globe should turn to; null lets it drift. */
  focus: string | null
}

/**
 * The hero globe: a WebGL dotted earth (cobe) with arcs from the Manila HQ
 * to every region Ugnexa serves. It drifts slowly, turns to a region when
 * one is chosen, and can be dragged. Reduced motion holds it still.
 */
export default function Globe({ focus }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const focusRef = useRef<string | null>(focus)
  focusRef.current = focus

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let size = canvas.offsetWidth

    let [phi, theta] = anglesFor([10, 105])
    let dragX: number | null = null
    let dragPhi = 0
    let raf = 0
    let t = 0

    let globe: ReturnType<typeof createGlobe>
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi,
        theta,
        dark: 1,
        diffuse: 1.6,
        mapSamples: 20000,
        mapBrightness: 5.5,
        mapBaseBrightness: 0.02,
        baseColor: [0.16, 0.27, 0.4],
        markerColor: CYAN,
        glowColor: [0.1, 0.32, 0.55],
        markers: [],
        arcColor: CYAN,
        arcWidth: 0.6,
        arcHeight: 0.28,
        markerElevation: 0,
        markerSurface: 1,
        scale: 1,
        opacity: 0.92,
      })
    } catch {
      canvas.parentElement?.classList.add('globe--fallback')
      return
    }

    const frame = () => {
      t += 1
      const f = focusRef.current
      const target = f ? regions.find((r) => r.id === f) : null

      if (dragX === null) {
        if (target) {
          const [tp, tt] = anglesFor(target.location)
          phi += angleDelta(phi, tp) * 0.06
          theta += (tt * 0.55 - theta) * 0.06
        } else if (!reduce) {
          phi += 0.0018
          theta += (0.22 - theta) * 0.02
        }
      }

      const pulse = reduce ? 1 : (t % 240) / 240

      globe.update({
        phi,
        theta,
        markers: regions.map((r) => ({
          location: r.location,
          size: r.home ? 0.07 : r.id === f ? 0.065 : 0.045,
          color: r.home ? GREEN : r.id === f ? WHITE : CYAN,
          id: r.id,
        })),
        arcs: regions
          .filter((r) => !r.home)
          .map((r, i) => {
            const selected = r.id === f
            const p = (pulse + i * 0.17) % 1
            return {
              from: home.location,
              to: r.location,
              color: selected ? WHITE : i % 2 ? BLUE : CYAN,
              progress: selected || reduce ? 1 : ([Math.max(0, p - 0.35), p] as [number, number]),
            }
          }),
      })
      raf = requestAnimationFrame(frame)
    }
    frame()
    requestAnimationFrame(() => canvas.classList.add('is-ready'))

    const restart = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(frame)
    }

    const onDown = (e: PointerEvent) => {
      dragX = e.clientX
      dragPhi = phi
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
      restart()
    }
    const onMove = (e: PointerEvent) => {
      if (dragX === null) return
      phi = dragPhi + (e.clientX - dragX) / 180
    }
    const onUp = () => {
      dragX = null
      canvas.style.cursor = ''
    }

    const onResize = () => {
      size = canvas.offsetWidth
      globe.update({ width: size * dpr, height: size * dpr })
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    window.addEventListener('resize', onResize)

    // Pause rendering while the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) restart()
      else cancelAnimationFrame(raf)
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      window.removeEventListener('resize', onResize)
      globe.destroy()
    }
  }, [])

  return (
    <div className="globe">
      <canvas
        ref={canvasRef}
        className="globe__canvas"
        aria-label="Globe showing the regions Ugnexa Catalyst serves, connected to its Manila headquarters"
        role="img"
      />
    </div>
  )
}
