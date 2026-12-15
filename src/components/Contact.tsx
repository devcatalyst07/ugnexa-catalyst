import { contact } from '../data/content'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__orbit" aria-hidden="true">
        <svg viewBox="0 0 600 600">
          <circle cx="300" cy="300" r="290" />
          <circle cx="300" cy="300" r="230" />
          <ellipse cx="300" cy="300" rx="120" ry="290" />
          <ellipse cx="300" cy="300" rx="230" ry="290" />
          <path d="M10 300h580M40 170h520M40 430h520" />
        </svg>
      </div>
      <div className="wrap contact__grid">
        <div className="contact__copy" data-reveal>
          <h2>Tell us what your business needs to run better.</h2>
          <p>
            A manual process, a system to modernize, an idea to launch. Describe it in your own
            words and we will come back with how we would build it.
          </p>
          <p className="contact__regions">
            Serving the Philippines, Australia & New Zealand, Asia, the United Arab Emirates, the United States, and Europe.
          </p>
        </div>
        <ul className="contact__options" data-stagger>
          <li>
            <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className="contact__option contact__option--primary">
              <span className="contact__option-title">Book a free 30-minute consultation</span>
              <span className="contact__option-meta">Pick a time on our calendar</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="contact__option">
              <span className="contact__option-title">Email us</span>
              <span className="contact__option-meta">{contact.email}</span>
            </a>
          </li>
          <li>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="contact__option">
              <span className="contact__option-title">Message us on WhatsApp</span>
              <span className="contact__option-meta">{contact.whatsappLabel}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
