const items = [
  'Custom business systems', 'CRM platforms', 'SaaS products', 'E-commerce', 'Booking systems',
  'Logistics platforms', 'Mobile apps', 'Progressive web apps', 'Dashboards & reporting',
  'Business automation', 'API integrations', 'Cloud infrastructure', 'AI assistants',
]

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="marquee__item">
            <svg viewBox="0 0 10 10"><path d="M2 1l5 4-5 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
