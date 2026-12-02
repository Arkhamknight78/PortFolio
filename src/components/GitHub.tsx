import { useGithubRepos, useGithubContributions, timeAgo } from '../hooks/useApi'
import { profile, projects } from '../data'
import { Flow } from './Diagrams'

const LANG_COLORS: Record<string, string> = {
  Java: '#e76f00',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'C++': '#f34b7d',
  HTML: '#e34c26',
  CSS: '#663399',
  'Jupyter Notebook': '#da5b0b',
}

const langColor = (lang: string) => LANG_COLORS[lang] ?? '#8b93a1'

const repoUrl = (name: string) => `https://github.com/${profile.github}/${name}`

export function FeaturedProjects() {
  const { data: repos } = useGithubRepos()
  const byName = Object.fromEntries(repos.map((r) => [r.name, r]))

  return (
    <div className="projects">
      {projects.map((p) => {
        const r = byName[p.repo]
        return (
          <article className={`card project ${p.featured ? 'is-featured' : ''}`} key={p.repo}>
            <div className="project-top">
              <span className="eyebrow">
                {p.featured && <span className="badge-latest">Latest</span>}
                {p.tag}
              </span>
              {r && (
                <span className="repo-meta">
                  {r.stargazers_count > 0 && <>★ {r.stargazers_count} · </>}updated {timeAgo(r.pushed_at)}
                </span>
              )}
            </div>
            <h3>
              <a href={repoUrl(p.repo)} target="_blank" rel="noreferrer">
                {p.title}
              </a>
            </h3>
            <p>{p.summary}</p>
            <Flow steps={p.flow} outcome={p.outcome} />
            <div className="project-foot">
              <div className="chips">
                {p.stack.map((s) => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
              <a className="repo-link" href={repoUrl(p.repo)} target="_blank" rel="noreferrer">
                <GitHubIcon /> Source ↗
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function GitHubActivity() {
  const { data: repos, live } = useGithubRepos()
  const { data: contrib } = useGithubContributions()
  const featured = new Set(projects.map((p) => p.repo))
  const own = repos.filter((r) => !r.fork && r.name !== profile.github)

  const langs: Record<string, number> = {}
  for (const r of own) if (r.language) langs[r.language] = (langs[r.language] || 0) + 1
  const langList = Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const langTotal = langList.reduce((s, [, n]) => s + n, 0)

  const recent = own.filter((r) => !featured.has(r.name)).slice(0, 6)

  if (!live) {
    return (
      <p className="source">
        <a href={profile.links.github} target="_blank" rel="noreferrer">See all repositories on GitHub ↗</a>
      </p>
    )
  }

  return (
    <div className="gh">
      <div className="gh-stats">
        <div className="card stat">
          <strong>{own.length}</strong>
          <span>public repositories</span>
        </div>
        {contrib?.total != null && (
          <div className="card stat">
            <strong>{contrib.total.toLocaleString('en-US')}</strong>
            <span>contributions this year</span>
          </div>
        )}
        <div className="card stat">
          <strong>{own[0] ? timeAgo(own[0].pushed_at) : '—'}</strong>
          <span>last push</span>
        </div>
        <div className="card gh-langs">
          <div className="lang-bar">
            {langList.map(([l, n]) => (
              <span key={l} style={{ width: `${(n / langTotal) * 100}%`, background: langColor(l) }} />
            ))}
          </div>
          <div className="lang-legend">
            {langList.map(([l, n]) => (
              <span key={l}>
                <i style={{ background: langColor(l) }} /> {l} <em>{Math.round((n / langTotal) * 100)}%</em>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="repo-list">
        {recent.map((r) => (
          <a className="repo-row" key={r.id} href={r.html_url} target="_blank" rel="noreferrer">
            <span className="repo-name">{r.name}</span>
            <span className="repo-desc">{r.description || ''}</span>
            <span className="repo-lang">
              {r.language && <i style={{ background: langColor(r.language) }} />}
              {r.language}
            </span>
            <span className="repo-time">{timeAgo(r.pushed_at)}</span>
          </a>
        ))}
      </div>
      <p className="source">
        <span className="live-dot on" /> Live from the GitHub API ·{' '}
        <a href={profile.links.github} target="_blank" rel="noreferrer">github.com/{profile.github} ↗</a>
      </p>
    </div>
  )
}

export function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
