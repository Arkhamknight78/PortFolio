import { useState } from 'react'
import type { ArchLink, SystemDesignView } from '../data'

/** Linear request path for a project card: A → B → C, optional fork at the end. */
export function Flow({ steps, outcome }: { steps: string[]; outcome?: [string, string] }) {
  return (
    <div className="flow" aria-label={`Request flow: ${steps.join(' to ')}`}>
      {steps.map((s, i) => (
        <span className="flow-step-wrap" key={s}>
          <span className={`flow-step ${i === 0 ? 'is-start' : ''}`}>{s}</span>
          {(i < steps.length - 1 || outcome) && <span className="flow-arrow" aria-hidden>→</span>}
        </span>
      ))}
      {outcome && (
        <span className="flow-outcome">
          <span className="ok">{outcome[0]}</span>
          <span className="err">{outcome[1]}</span>
        </span>
      )}
    </div>
  )
}

/** Connector between two columns: one-way, two-way, or a repeated request/response loop. */
function Link({ link }: { link?: ArchLink }) {
  const kind = link?.kind ?? 'oneway'
  return (
    <div className={`arch-link-wrap is-${kind}`}>
      {link?.label && <span className="arch-link-label">{link.label}</span>}
      <div className="arch-link" aria-hidden>
        <span className="packet" />
        {kind !== 'oneway' && <span className="packet is-back" />}
      </div>
      {kind === 'loop' && <span className="arch-loop">↻ until done</span>}
    </div>
  )
}

/** Column-based architecture diagram with tabs, used in the experience section. */
export function SystemDesign({ designs }: { designs: SystemDesignView[] }) {
  const [active, setActive] = useState(designs[0]?.id)
  const design = designs.find((d) => d.id === active)
  if (!design) return null

  return (
    <div className="sysdesign">
      <div className="sysdesign-head">
        <span className="eyebrow">System design · simplified</span>
        <div className="tabs" role="tablist">
          {designs.map((d) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={d.id === active}
              className={`tab ${d.id === active ? 'is-active' : ''}`}
              onClick={() => setActive(d.id)}
            >
              {d.title}
            </button>
          ))}
        </div>
      </div>

      <div className="arch" key={design.id}>
        {design.columns.map((col, i) => (
          <div className="arch-col-wrap" key={col.title}>
            <div className={`arch-col ${col.accent ? 'is-accent' : ''}`}>
              {col.entry && <div className="arch-entry">↓ {col.entry}</div>}
              <div className="arch-col-title">{col.title}</div>
              {col.nodes.map((n) => (
                <div className="arch-node" key={n.label}>
                  <span>{n.label}</span>
                  {n.sub && <small>{n.sub}</small>}
                </div>
              ))}
            </div>
            {i < design.columns.length - 1 && <Link link={col.link} />}
          </div>
        ))}
      </div>
      <p className="sysdesign-caption">
        {design.caption}
        {design.source && (
          <>
            {' '}
            <a className="sysdesign-source" href={design.source.href} target="_blank" rel="noreferrer">
              {design.source.label} ↗
            </a>
          </>
        )}
      </p>
      {design.steps && (
        <ol className="sysdesign-steps">
          {design.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
    </div>
  )
}
