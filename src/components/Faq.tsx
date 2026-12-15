import { contact, faqs } from '../data/content'

export default function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq__grid">
        <header className="faq__head" data-reveal>
          <h2>Questions clients ask before we start</h2>
          <div className="faq__card">
            <h3>Have a different question?</h3>
            <p>Send it over and our team will get back to you directly.</p>
            <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </header>
        <div className="faq__list" data-stagger>
          {faqs.map((f, i) => (
            <details key={f.id} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
