import { profile, about, skills, projects } from './data.js'

const STREAK_COLORS = ['#ef4444', '#9f1239', '#8b5cf6', '#3b82f6', '#c026d3']

// Fixed, so the streaks are the same on every visit (no layout jumps).
const STREAKS = Array.from({ length: 18 }, (_, i) => {
  const r = (n) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2) // 0..1
  return {
    x: `${Math.round(r(1) * 115)}%`,
    y: `${Math.round(r(6) * 90)}%`,
    w: `${r(2) > 0.7 ? 2 : 1}px`,
    len: `${Math.round(120 + r(3) * 220)}px`,
    dur: `${(7 + r(4) * 9).toFixed(1)}s`,
    delay: `${(-r(5) * 16).toFixed(1)}s`,
    o: (0.35 + r(7) * 0.5).toFixed(2),
    c: STREAK_COLORS[i % STREAK_COLORS.length],
  }
})

function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      {STREAKS.map((s, i) => (
        <span
          key={i}
          className="streak"
          style={{
            '--x': s.x,
            '--y': s.y,
            '--w': s.w,
            '--len': s.len,
            '--dur': s.dur,
            '--delay': s.delay,
            '--o': s.o,
            '--c': s.c,
          }}
        />
      ))}
    </div>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="logo">
        {profile.name.split(' ')[0]}
      </a>
      <nav>
        <a href="#about">About</a>
        {projects.length > 0 && <a href="#projects">Projects</a>}
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      {profile.photo && (
        <img
          className="avatar"
          src={`${import.meta.env.BASE_URL}${profile.photo}`}
          alt={`Photo of ${profile.name}`}
          width="120"
          height="120"
        />
      )}
      <p className="eyebrow">Hello, I'm</p>
      <h1>{profile.name}</h1>
      <h2>{profile.role}</h2>
      <p className="lead">{profile.tagline}</p>
      <div className="actions">
        <a
          className="btn primary"
          href={projects.length > 0 ? '#projects' : '#about'}
        >
          {projects.length > 0 ? 'See my work' : 'About me'}
        </a>
        <a className="btn" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <h3 className="section-title">About</h3>
      {about.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <ul className="skills">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h3 className="section-title">Projects</h3>
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer">
                View project →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <h3 className="section-title">Contact</h3>
      <p>
        Have a question or want to work together? I'd love to hear from you.
      </p>
      {profile.email ? (
        <a className="btn primary" href={`mailto:${profile.email}`}>
          Say hello
        </a>
      ) : (
        <a
          className="btn primary"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          Connect on LinkedIn
        </a>
      )}
      <div className="links">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Backdrop />
      <Nav />
      <main>
        <Hero />
        <About />
        {projects.length > 0 && <Projects />}
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  )
}
