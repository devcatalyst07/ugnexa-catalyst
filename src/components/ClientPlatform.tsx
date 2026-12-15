const features = [
  { id: 'progress', name: 'Live project progress', detail: 'What is being worked on, what is done, and what comes next.' },
  { id: 'tasks', name: 'Tasks and their status', detail: 'Every task visible, so you never chase updates across email threads.' },
  { id: 'announcements', name: 'Announcements and deliverables', detail: 'Milestones, releases, and decisions posted where they can’t be missed.' },
  { id: 'communication', name: 'Direct line to your engineers', detail: 'Talk to the people building your system, right next to the work.' },
]

export default function ClientPlatform() {
  return (
    <section className="platform" id="platform">
      <div className="wrap platform__grid">
        <div className="platform__copy" data-reveal>
          <h2>You see the work while it happens</h2>
          <p>
            Every client gets Catalyst, our client workspace for the whole project. Updates,
            tasks, and conversations live in one place from kickoff to handover.
          </p>
          <ul className="platform__features" data-stagger>
            {features.map((f) => (
              <li key={f.id}>
                <h3>{f.name}</h3>
                <p>{f.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mock" data-reveal role="img" aria-label="Illustration of the Catalyst workspace showing project progress, task statuses, an announcement, and messages with the team">
          <div className="mock__bar">
            <span /><span /><span />
            <em>Catalyst workspace</em>
          </div>
          <div className="mock__body">
            <div className="mock__panel mock__panel--wide">
              <div className="mock__row">
                <p className="mock__label">Project progress</p>
                <p className="mock__pct">68%</p>
              </div>
              <div className="mock__meter"><span /></div>
              <p className="mock__meta">Phase 4 of 6, build and review</p>
            </div>
            <div className="mock__panel">
              <p className="mock__label">Tasks</p>
              <ul className="mock__tasks">
                <li><i className="s-done" />API integration<em>Done</em></li>
                <li><i className="s-active" />Client dashboard<em>In progress</em></li>
                <li><i className="s-next" />UAT and feedback<em>Up next</em></li>
              </ul>
            </div>
            <div className="mock__panel">
              <p className="mock__label">Messages</p>
              <p className="mock__msg mock__msg--them">Sprint demo is ready for your review.</p>
              <p className="mock__msg mock__msg--you">Looks great, approved.</p>
            </div>
            <div className="mock__panel mock__panel--wide mock__panel--note">
              <p className="mock__label">Announcement</p>
              <p>Staging release scheduled for Friday</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
