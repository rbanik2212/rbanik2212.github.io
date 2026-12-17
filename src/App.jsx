import { profile, about, skills, projects } from './data.js'

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="logo">
        {profile.name.split(' ')[0]}
      </a>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <p className="eyebrow">Hello, I'm</p>
      <h1>{profile.name}</h1>
      <h2>{profile.role}</h2>
      <p className="lead">{profile.tagline}</p>
      <div className="actions">
        <a className="btn primary" href="#projects">
          See my work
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
        Have a question or want to work together? My inbox is open.
      </p>
      <a className="btn primary" href={`mailto:${profile.email}`}>
        Say hello
      </a>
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
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  )
}
