import type { CSSProperties, ReactNode } from 'react'

/** A row of small mono tags, e.g. a tech stack. */
export function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((item) => (
        <span className="chip" key={item}>
          {item}
        </span>
      ))}
    </div>
  )
}

/** Card surface with an optional small uppercase title. */
export function Card({
  title,
  className = '',
  children,
}: {
  title?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`card ${className}`.trim()}>
      {title && <h4 className="card-title">{title}</h4>}
      {children}
    </div>
  )
}

/**
 * A single stat with a value and label, e.g. "1.3s p99 latency".
 * Used in a `StatGrid` or standalone.
 */
export interface Stat {
  value: ReactNode
  label: string
  /** Small before → after line under the value, e.g. "25s → 1.3s". */
  detail?: string
}
/**
 * Responsive grid of stats, e.g. for a dashboard or page highlights.
 * The number of columns follows the number of stats and the available width,
 * so adding or removing a stat needs no CSS change.
 */
interface StatGridProps {
  stats: Stat[]
  /**
   * `strip`: one bordered panel with divider lines (page highlights).
   * `cards`: separate cards with gaps (dashboard stats).
   */
  variant?: 'strip' | 'cards'
  /** Narrowest a column may get before the grid wraps to fewer columns. */
  minColumnWidth?: string
  /** Adds the scroll-in animation to each stat. */
  reveal?: boolean
  /** Extra grid items rendered after the stats (e.g. a chart card). */
  children?: ReactNode
}

/**
 * functional component for rendering a responsive grid of stats, e.g. for a dashboard or page highlights.
 * Responsive stat grid: the number of columns follows the number of stats
 * and the available width, so adding or removing a stat needs no CSS change.
 */
export function StatGrid({
  stats,
  variant = 'cards',
  minColumnWidth = '160px',
  reveal = false,
  children,
}: StatGridProps) {
  const style = { '--stat-min': minColumnWidth } as CSSProperties
  const itemClass = ['stat', variant === 'cards' ? 'card' : '', reveal ? 'reveal' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`stat-grid is-${variant}`} style={style}>
      {stats.map((s) => (
        <div className={itemClass} key={s.label}>
          <strong>{s.value}</strong>
          {s.detail && <em className="stat-detail">{s.detail}</em>}
          <span>{s.label}</span>
        </div>
      ))}
      {children}
    </div>
  )
}
