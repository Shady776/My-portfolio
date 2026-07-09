import { useState, useEffect } from 'react'
import './App.css'

const GH_USER = 'Shady776'

const skillGroups = [
  { label: 'languages', tags: ['Python', 'JavaScript'] },
  { label: 'backend', tags: ['FastAPI', 'RESTful APIs', 'SQLAlchemy'] },
  { label: 'databases', tags: ['PostgreSQL', 'SQLite', 'Redis'] },
  { label: 'frontend', tags: ['React.js', 'Bootstrap', 'Tailwind'] },
  { label: 'tools', tags: ['Git', 'GitHub', 'VS Code', 'Vercel'] },
  { label: 'expertise', tags: ['Full Stack Development', 'API Security', 'Authentication'] },
]

const projects = [
  {
    name: 'Eventix',
    role: 'Frontend + Backend',
    description: 'An event platform where organizers can create events and sell tickets directly through the app.',
    links: [
      { label: 'Frontend', url: 'https://github.com/Shady776/Eventix.git' },
      { label: 'Backend', url: 'https://github.com/Shady776/Eventix-backend.git' },
    ],
  },
  {
    name: 'University Connect',
    role: 'Frontend + Backend',
    description: 'A learning platform for course enrollment, assignment submission, AI-assisted grading, and in-course testing.',
    links: [
      { label: 'Frontend', url: 'https://github.com/Shady776/University-Connect-Frontend.git' },
      { label: 'Backend', url: 'https://github.com/Shady776/university-connect.git' },
    ],
  },
  {
    name: 'Hextant AI (Hexy)',
    role: 'Contributor',
    description: 'Hextant-AI is a domain-driven backend service designed to support an AI chat/conversation platform.',
    links: [{ label: 'Repo', url: 'https://github.com/SlackOps01/Hextant-AI.git' }],
  },
  {
    name: 'File Repository',
    role: 'Backend',
    description: 'A file repository built with FastAPI, PostgreSQL and Cloudinary, designed for file storage.',
    links: [{ label: 'Repo', url: 'https://github.com/Shady776/File-Repository.git' }],
  },
]

const tabs = [
  { id: 'about', label: 'about', ext: 'tsx' },
  { id: 'skills', label: 'skills', ext: 'json' },
  { id: 'projects', label: 'projects', ext: 'tsx' },
  { id: 'contact', label: 'contact', ext: 'tsx' },
]

function App() {
  const [user, setUser] = useState(null)
  const [active, setActive] = useState('about')
  const [gutterLines, setGutterLines] = useState(60)

  useEffect(() => {
    async function load() {
      try {
        const uRes = await fetch(`https://api.github.com/users/${GH_USER}`)
        if (uRes.ok) setUser(await uRes.json())
      } catch (e) {
        // profile fetch is non-critical, fail silently
      }
    }
    load()
  }, [])

  useEffect(() => {
    const sections = tabs.map((t) => document.getElementById(t.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    function recalc() {
      const lines = Math.ceil(document.body.scrollHeight / 26.4) + 4
      setGutterLines(lines)
    }
    recalc()
    window.addEventListener('resize', recalc)
    const t = setTimeout(recalc, 300) // catch late layout shifts after fetch
    return () => {
      window.removeEventListener('resize', recalc)
      clearTimeout(t)
    }
  }, [user])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <nav className="tabbar">
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`tab${active === t.id ? ' active' : ''}`}
            onClick={() => scrollTo(t.id)}
          >
            {t.label}
            <span className="ext">.{t.ext}</span>
          </button>
        ))}
      </nav>

      <div className="frame">
        <div className="gutter">
          {Array.from({ length: gutterLines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <main className="main">
      <div className="container">
        <section id="about">
          <div className="comment">// full-stack developer</div>
          <h1>Salisu Temitayo</h1>
          <div className="role">
            <span className="kw">const</span> role = <span className="str">"Full-Stack Developer"</span>;
          </div>
          <p className="lede">
            {user?.bio || (
              <>
                I build things end to end — <span className="accent">frontend, backend, and everything
                that connects them</span>. 
              </>
            )}
          </p>
          <div className="cta-row">
            <a className="btn primary" href={`https://github.com/${GH_USER}`} target="_blank" rel="noopener noreferrer">
              → view github
            </a>
            <button className="btn" onClick={() => scrollTo('skills')}>skills</button>
            <button className="btn" onClick={() => scrollTo('projects')}>projects</button>
            <button className="btn" onClick={() => scrollTo('contact')}>get in touch</button>
          </div>
        </section>

        <section id="skills">
          <h2>skills</h2>
          <div className="comment" style={{ marginBottom: 20 }}>// stack.json</div>
          <div className="skill-groups">
            {skillGroups.map((g) => (
              <div className="skill-group" key={g.label}>
                <div className="label">"{g.label}": [</div>
                <div className="skill-tags">
                  {g.tags.map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="close">]</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>projects</h2>
          <div className="comment" style={{ marginBottom: 20 }}>
            // a few things I've worked on recently
          </div>
          <div className="repo-list">
            {projects.map((p) => (
              <div className="repo-card" key={p.name}>
                <div className="repo-name">{p.name}</div>
                <div className="repo-desc">{p.description}</div>
                {p.role && (
                  <div className="repo-meta">
                    <span>{p.role}</span>
                  </div>
                )}
                <div className="repo-links">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.label} →
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>contact</h2>
          <div className="comment" style={{ marginBottom: 16 }}>// let's build something</div>
          <div className="contact-links">
            <a href={`https://github.com/${GH_USER}`} target="_blank" rel="noopener noreferrer">
              → github.com/{GH_USER}
            </a>
            <a href="mailto:temitayosalisu42@gmail.com">
              → temitayosalisu42@gmail.com
            </a>
             <a href="https://wa.me/2347046469984" target="_blank" rel="noopener noreferrer">
              → WhatsApp me
            </a>
          </div>
        </section>

        <footer>
          <span className="kw">export default</span> Portfolio; <span className="comment">// built for {GH_USER}</span>
        </footer>
      </div>
        </main>
      </div>
    </div>
  )
}

export default App