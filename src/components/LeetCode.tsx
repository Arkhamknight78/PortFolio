import { useMemo } from 'react'
import { timeAgo, useLeetcode } from '../hooks/useApi'
import { profile } from '../data'
import type { DifficultyCounts, LeetCodeStats } from '../../shared/types'

type Level = Exclude<keyof DifficultyCounts, 'all'>
interface Day {
  key: string
  n: number
}

const DIFFS: { key: Level; label: string }[] = [
  { key: 'easy', label: 'Easy' },
  { key: 'medium', label: 'Medium' },
  { key: 'hard', label: 'Hard' },
]

function Ring({ solved, total }: Pick<LeetCodeStats, 'solved' | 'total'>) {
  const r = 54
  const c = 2 * Math.PI * r
  let offset = 0
  return (
    <div className="ring">
      <svg viewBox="0 0 140 140" role="img" aria-label={`${solved.all} problems solved`}>
        <circle cx="70" cy="70" r={r} className="ring-track" />
        {DIFFS.map(({ key }) => {
          const len = (solved[key] / total.all) * c
          const el = (
            <circle
              key={key}
              cx="70"
              cy="70"
              r={r}
              className={`ring-seg ${key}`}
              strokeDasharray={`${Math.max(len - 2, 0)} ${c}`}
              strokeDashoffset={-offset}
            />
          )
          offset += len
          return el
        })}
      </svg>
      <div className="ring-label">
        <strong>{solved.all}</strong>
        <span>/ {total.all} solved</span>
      </div>
    </div>
  )
}

function Heatmap({ calendar }: Pick<LeetCodeStats, 'calendar'>) {
  const weeks = useMemo(() => {
    // Normalise LeetCode's unix-second keys to UTC day buckets.
    const byDay = new Map<string, number>()
    for (const [ts, n] of Object.entries(calendar || {})) {
      const day = new Date(Number(ts) * 1000).toISOString().slice(0, 10)
      byDay.set(day, (byDay.get(day) || 0) + n)
    }
    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)
    const start = new Date(today)
    start.setUTCDate(start.getUTCDate() - 364 - start.getUTCDay())
    const cols: Day[][] = []
    for (let d = new Date(start); d <= today; d.setUTCDate(d.getUTCDate() + 1)) {
      if (d.getUTCDay() === 0 || cols.length === 0) cols.push([])
      const key = d.toISOString().slice(0, 10)
      cols.at(-1)?.push({ key, n: byDay.get(key) ?? 0 })
    }
    return cols
  }, [calendar])

  const level = (n: number) => (n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4)
  const total = weeks.flat().reduce((s, d) => s + d.n, 0)
  if (!total) return null

  return (
    <div className="heatmap-wrap">
      <div className="heatmap" role="img" aria-label={`${total} submissions in the last year`}>
        {weeks.map((w, i) => (
          <div className="hm-col" key={i}>
            {w.map((d) => (
              <span key={d.key} className={`hm-cell l${level(d.n)}`} title={`${d.key}: ${d.n} submissions`} />
            ))}
          </div>
        ))}
      </div>
      <div className="heatmap-foot">
        <span>{total} submissions in the last 12 months</span>
        <span className="hm-legend">
          less {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`hm-cell l${l}`} />)} more
        </span>
      </div>
    </div>
  )
}

export default function LeetCode() {
  const { data, live } = useLeetcode()
  const maxTag = data.topTags[0]?.solved || 1

  return (
    <div className="lc">
      <div className="lc-grid">
        <div className="card lc-main">
          <Ring solved={data.solved} total={data.total} />
          <div className="lc-diffs">
            {DIFFS.map(({ key, label }) => (
              <div className="lc-diff" key={key}>
                <div className="lc-diff-row">
                  <span className={`dot ${key}`} />
                  <span>{label}</span>
                  <strong>{data.solved[key]}</strong>
                  <span className="muted">/ {data.total[key]}</span>
                </div>
                <div className="bar">
                  <span className={key} style={{ width: `${(data.solved[key] / data.total[key]) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lc-stats">
          <div className="card stat">
            <strong>#{data.ranking.toLocaleString('en-US')}</strong>
            <span>global rank</span>
          </div>
          <div className="card stat">
            <strong>{data.streak}<small> days</small></strong>
            <span>current streak</span>
          </div>
          <div className="card stat">
            <strong>{data.activeDays}</strong>
            <span>active days</span>
          </div>
          <div className="card stat">
            <strong>{data.languages[0]?.name}</strong>
            <span>primary language</span>
          </div>
        </div>

        <div className="card lc-tags">
          <h4>Top topics</h4>
          {data.topTags.map((t) => (
            <div className="tag-row" key={t.name}>
              <span>{t.name}</span>
              <div className="bar thin">
                <span style={{ width: `${(t.solved / maxTag) * 100}%` }} />
              </div>
              <strong>{t.solved}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <Heatmap calendar={data.calendar} />
      </div>

      <p className="source">
        <span className={`live-dot ${live ? 'on' : ''}`} />
        {live ? 'Served by' : 'Cached snapshot from'}{' '}
        <a href={`https://github.com/${profile.github}/Leetcode-Github-CLI`} target="_blank" rel="noreferrer">
          leetcode-sync
        </a>
        {data.fetchedAt && <> · synced {timeAgo(data.fetchedAt)}</>} ·{' '}
        <a href={profile.links.leetcode} target="_blank" rel="noreferrer">
          leetcode.com/u/VinayakS78 ↗
        </a>
      </p>
    </div>
  )
}
