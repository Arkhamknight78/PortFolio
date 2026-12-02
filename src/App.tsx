import { useEffect, useState, type ReactNode } from 'react'
import { profile, highlights, experience, skills, recognition, saaslabsDesigns } from './data'
import { SystemDesign } from './components/Diagrams'
import LeetCode from './components/LeetCode'
import { FeaturedProjects, GitHubActivity, GitHubIcon } from './components/GitHub'
import { Card, Chips, StatGrid } from './components/ui'

const NAV: [id: string, label: string][] = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['stats', 'Stats'],
  ['skills', 'Skills'],
  ['recognition', 'Recognition'],
  ['contact', 'Contact'],
]

function Nav() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">vs</span>
          <span className="logo-text">vinayak.saxena</span>
        </a>
        <nav>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-sm" href={profile.links.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
      </div>
    </header>
  )
}

interface SectionProps {
  id: string
  index: string
  title: string
  kicker?: string
  children: ReactNode
}

function Section({ id, index, title, kicker, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="section-head reveal">
        <span className="section-index">{index}</span>
        <h2>{title}</h2>
        {kicker && <p className="kicker">{kicker}</p>}
      </div>
      {children}
    </section>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="status">
          <span className="live-dot on" /> SDE-1 @ SaaSLabs · {profile.location}
        </div>
        <h1>
          Hi, I’m Vinayak.
          <br />
          <span className="grad">I build backends that scale.</span>
        </h1>
        <p className="lede">{profile.tagline}</p>
        <div className="hero-cta">
          <a className="btn" href="#projects">See the systems</a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
        <div className="socials">
          <a href={profile.links.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </div>
      </div>

      <div className="hero-side">
        <div className="avatar">
          <img src="/avatar-graduation.jpg" alt="Vinayak Saxena" width="800" height="800" />
        </div>
        <div className="terminal" aria-hidden>
          <div className="terminal-bar"><i /><i /><i /><span>~/vinayak</span></div>
          <pre>
            <span className="c-muted">$</span> whoami --json{'\n'}
            {'{'}{'\n'}
            {'  '}<span className="c-key">"role"</span>: <span className="c-str">"backend engineer", "FullStack engineer"</span>,{'\n'}
            {'  '}<span className="c-key">"stack"</span>: [<span className="c-str">"NestJS"</span>, <span className="c-str">"Spring Boot"</span>, <span className="c-str">"MongoDB"</span>, <span className="c-str">"MySQL"</span>,  <span className="c-str">"ClickHouse"</span>, <span className="c-str">"Redis"</span>],{'\n'}
            {'  '}<span className="c-key">"focus"</span>: <span className="c-str">"APIs · microservices · event-driven architectures"</span>,{'\n'}
            {'  '}<span className="c-key">"open_to_work"</span>: <span className="c-num">true</span>,{'\n'}
            {'  '}<span className="c-key">"notice_period"</span>: <span className="c-str">"immediate"</span>{'\n'}
            {'}'}<span className="cursor" />
          </pre>
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <div className="highlights">
      <StatGrid stats={highlights} variant="strip" minColumnWidth="200px" reveal />
    </div>
  )
}

function Experience() {
  return (
    <div className="timeline">
      {experience.map((job, i) => (
        <article className="job reveal" key={job.company}>
          <div className="job-rail"><span className={`job-dot ${i === 0 ? 'is-current' : ''}`} /></div>
          <div className="job-body">
            <div className="job-head">
              <div>
                <h3>
                  {job.company}
                  {job.product && <span className="muted"> · {job.product}</span>}
                </h3>
                <div className="job-role">
                  {job.role}
                  {job.award && <span className="badge-award">★ {job.award}</span>}
                </div>
              </div>
              <div className="job-meta">
                <span>{job.period}</span>
                <span className="muted">{job.location}</span>
              </div>
            </div>
            <ul>
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {i === 0 && <SystemDesign designs={saaslabsDesigns} />}
            <Chips items={job.stack} />
          </div>
        </article>
      ))}
    </div>
  )
}

function Skills() {
  return (
    <div className="skills">
      {skills.map((g) => (
        <Card title={g.group} className={`skill-group tone-${g.tone} reveal`} key={g.group}>
          <Chips items={g.items} />
        </Card>
      ))}
    </div>
  )
}

function Recognition() {
  return (
    <div className="recognition">
      {recognition.map((r) => (
        <Card title={r.kind} className={`rec reveal ${r.stats ? 'has-stats' : ''}`} key={r.title}>
          <h3>{r.title}</h3>
          <div className="rec-issuer">{r.issuer}</div>
          <p>{r.note}</p>
          {r.stats && (
            <div className="rec-stats">
              {r.stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

function Contact() {
  return (
    <div className="contact card reveal">
      <div>
        <h3>Have a backend problem worth solving?</h3>
        <p className="muted">
          I’m happy to talk about backend roles, system design, or anything involving APIs at scale.
          Email or call, whichever is easier.
        </p>
      </div>
      <div className="contact-actions">
        <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  )
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <div className="aurora" aria-hidden />
      <div className="bg-grid" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <Section id="experience" index="01" title="Experience" kicker="Where I’ve shipped backend code to production.">
          <Experience />
        </Section>
        <Section
          id="projects"
          index="02"
          title="Backend projects"
          kicker="Each card shows the request path through the system. Live metadata pulled from GitHub."
        >
          <FeaturedProjects />
          <h3 className="sub-head">More on GitHub</h3>
          <GitHubActivity />
        </Section>
        <Section id="stats" index="03" title="Problem solving" kicker="Data structures & algorithms practice, tracked on LeetCode.">
          <LeetCode />
        </Section>
        <Section id="skills" index="04" title="Toolbox">
          <Skills />
        </Section>
        <Section id="recognition" index="05" title="Recognition" kicker="Small list, earned the hard way.">
          <Recognition />
        </Section>
        <Section id="contact" index="06" title="Contact">
          <Contact />
        </Section>
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Vinayak Saxena</span>
        <span className="muted">Built with React + TypeScript + Vite · stats served by a Custom Homemade API</span>
      </footer>
    </>
  )
}
