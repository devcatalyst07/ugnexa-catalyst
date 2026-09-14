import { useState } from 'react'
import { techLayers } from '../data/content'

/**
 * Technology shown as a system schematic — five connected layers on a spine,
 * the way an engineer would actually draw the stack. Selecting a layer
 * explains its role; no logo wall.
 */
export default function TechEcosystem() {
  const [activeId, setActiveId] = useState<string>(techLayers[0].id)

  return (
    <section className="tech" id="technology">
      <div className="section-head">
        <p className="mono-comment">{'// technology & expertise'}</p>
        <h2>The stack, drawn as we build it.</h2>
        <p className="section-lede">
          Every system we deliver is composed from these layers. Select one to see its role.
        </p>
      </div>

      <div className="tech__schematic reveal-item">
        <span className="tech__spine" aria-hidden="true" />
        {techLayers.map((layer, i) => {
          const open = layer.id === activeId
          return (
            <div key={layer.id} className={`tech__layer ${open ? 'is-active' : ''}`}>
              <button
                className="tech__layer-head"
                aria-expanded={open}
                onClick={() => setActiveId(layer.id)}
              >
                <span className="tech__port" aria-hidden="true" />
                <span className="tech__layer-num">L{i + 1}</span>
                <span className="tech__layer-name">{layer.name}</span>
                <span className="tech__layer-count">{layer.items.length} components</span>
              </button>
              <div className="tech__layer-body" hidden={!open}>
                <p className="tech__role">{layer.role}</p>
                <ul className="tech__chips">
                  {layer.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      <p className="tech__note">
        We choose technology on evidence and practical value — and we reconsider tools when
        their cost or complexity outweighs their benefit.
      </p>
    </section>
  )
}
