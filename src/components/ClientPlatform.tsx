import { useEffect, useState } from 'react'

const LOOP_MS = 9000

const features = [
  {
    id: 'progress',
    name: 'Live project progress',
    detail: 'A clear view of what is being worked on, what has been completed, and what comes next.',
  },
  {
    id: 'tasks',
    name: 'Tasks & ongoing activities',
    detail: 'Every task visible with its status — no chasing updates across email threads.',
  },
  {
    id: 'announcements',
    name: 'Announcements',
    detail: 'Important milestones, releases, and decisions posted where they can\u2019t be missed.',
  },
  {
    id: 'communication',
    name: 'Direct team communication',
    detail: 'Talk to the engineers building your system, inside the context of the work itself.',
  },
]

/**
 * The client workspace: an abstract, CSS-built mock of the platform —
 * progress, tasks, an announcement, and a message thread — paired with the
 * feature list. Deliberately schematic rather than a fake screenshot.
 */
export default function ClientPlatform() {
  const [pct, setPct] = useState(30)

  // Live percentage counter, synced to the CSS bar-fill loop (30% -> 68%,
  // hold, rewind). Reduced motion pins it at the final value.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPct(68)
      return
    }
    let raf = 0
    const started = performance.now()
    const tick = (now: number) => {
      const t = ((now - started) / LOOP_MS) % 1
      let p: number
      if (t < 0.38) p = 30 + (t / 0.38) * 38
      else if (t < 0.86) p = 68
      else p = 68 - ((t - 0.86) / 0.14) * 38
      setPct(Math.round(p))
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="platform" id="platform">
      <div className="section-head section-head--onDark">
        <p className="mono-comment">{'// your project, in one place'}</p>
        <h2>A dedicated workspace for every client.</h2>
        <p className="section-lede">
          Alongside every engagement, clients get access to our own office platform — a
          centralized workspace for the entire project. Instead of updates, communication, and
          task tracking scattered across different tools, everything lives in one place,
          keeping the development process transparent and organized from kickoff to handover.
        </p>
      </div>

      <div className="platform__grid reveal-item">
        <ul className="platform__features">
          {features.map((f) => (
            <li key={f.id}>
              <span className="tick" aria-hidden="true">›</span>
              <div>
                <strong>{f.name}</strong>
                <p>{f.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="platform__mock" role="img" aria-label="Schematic view of the client workspace: project progress, task statuses, an announcement, and team messages">
          <div className="platform__mock-bar">
            <span className="platform__dot" /><span className="platform__dot" /><span className="platform__dot" />
            <em>client workspace</em>
          </div>
          <div className="platform__mock-body">
            <div className="platform__panel platform__panel--progress">
              <p className="platform__panel-label platform__panel-label--split">
                project progress
                <span className="platform__pct">{pct}%</span>
              </p>
              <div className="platform__bar"><span style={{ width: '68%' }} /></div>
              <p className="platform__panel-meta">phase 4 of 6 — build &amp; review</p>
            </div>

            <div className="platform__panel platform__panel--tasks">
              <p className="platform__panel-label">tasks</p>
              <ul>
                <li><span className="platform__status platform__status--done" />API integration<em>done</em></li>
                <li><span className="platform__status platform__status--active" />Client dashboard<em>in progress</em></li>
                <li><span className="platform__status platform__status--queued" />UAT &amp; feedback<em>up next</em></li>
              </ul>
            </div>

            <div className="platform__panel platform__panel--announce">
              <p className="platform__panel-label">announcement</p>
              <p className="platform__announce-text">Staging release scheduled — Friday</p>
            </div>

            <div className="platform__panel platform__panel--chat">
              <p className="platform__panel-label">messages</p>
              <div className="platform__msg platform__msg--them">Sprint demo is ready for review</div>
              <div className="platform__msg platform__msg--typing" aria-hidden="true">
                <span /><span /><span />
              </div>
              <div className="platform__msg platform__msg--you">Looks great — approved ✓</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
