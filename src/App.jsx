import { useState, useEffect } from 'react'
import { profile } from './data/profile'
import './App.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#platforms', label: 'Profiles' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

const socialLinks = [
  { label: 'GitHub', url: profile.links.github },
  { label: 'LinkedIn', url: profile.links.linkedin },
  { label: 'LeetCode', url: profile.links.leetcode },
  { label: 'CodeChef', url: profile.links.codechef },
  { label: 'Codeforces', url: profile.links.codeforces },
  { label: 'HackerRank', url: profile.links.hackerrank },
  { label: 'Codolio', url: profile.links.codolio },
  { label: 'X / Twitter', url: profile.links.twitter },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#" className="logo">
        <span className="logo-bracket">&lt;</span>PK<span className="logo-bracket">/&gt;</span>
      </a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
        <span className={`burger ${open ? 'open' : ''}`} />
      </button>
      <nav className={open ? 'open' : ''}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Hire me</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="grid-overlay" />
      </div>

      <div className="hero-inner">
        <div className="hero-left">
          <div className="status-pill">
            <span className="status-dot" />
            Available for internships & collaborations
          </div>

          <p className="hero-eyebrow">Software Engineer · {profile.year}</p>
          <h1>
            Hi, I'm <span className="gradient-text">{profile.name.split(' ')[0]}</span>
            <br />
            Kushwaha.
          </h1>
          <p className="hero-sub">{profile.title}</p>
          <p className="hero-loc">{profile.location}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              GitHub ↗
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">Email me</a>
          </div>

          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-val">{profile.github.repos}</span>
              <span className="metric-key">repos</span>
            </div>
            <div className="metric-div" />
            <div className="metric">
              <span className="metric-val">36+</span>
              <span className="metric-key">problems solved</span>
            </div>
            <div className="metric-div" />
            <div className="metric">
              <span className="metric-val">{profile.leetcode.acceptance}</span>
              <span className="metric-key">LC acceptance</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="terminal">
            <div className="terminal-bar">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
              <span className="terminal-title">developer.json</span>
            </div>
            <pre className="terminal-body"><code>{`{
  "name": "Piyush Kushwaha",
  "role": "Software Engineer",
  "year": "3rd Year BTech IT",
  "college": "REC Mirzapur",
  "stack": [
    "C/C++", "React", "JavaScript",
    "HTML/CSS", "Flutter", "Linux"
  ],
  "focus": [
    "Web Development",
    "DSA & CP",
    "Open Source"
  ],
  "github": "@Pk1823",
  "leetcode": "@pk2428",
  "status": "building..."
}`}</code></pre>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ num, title, subtitle }) {
  return (
    <div className="section-head">
      <span className="section-num">{num}</span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <SectionHead num="01" title="About" subtitle="Who I am & what I do" />
      <div className="about-layout">
        <div className="about-text">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="about-side">
          <div className="info-card">
            <span className="info-label">Education</span>
            <strong>BTech IT — 3rd Year</strong>
            <span>REC Mirzapur (AKTU)</span>
          </div>
          <div className="info-card">
            <span className="info-label">GitHub Badges</span>
            <div className="badge-row">
              {profile.github.badges.map((b) => (
                <span key={b} className="gh-badge">{b}</span>
              ))}
            </div>
          </div>
          <div className="tag-cloud">
            {profile.github.interests.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead num="02" title="Tech Stack" subtitle="Languages & tools I work with" />
      <div className="skills-bento">
        {profile.skills.map((s, i) => (
          <div
            key={s.name}
            className={`skill-tile ${i === 0 || i === 1 ? 'wide' : ''}`}
            style={{ '--accent': s.color }}
          >
            <span className="skill-icon">{s.icon}</span>
            <span className="skill-name">{s.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Platforms() {
  return (
    <section className="section" id="platforms">
      <SectionHead num="03" title="Coding Profiles" subtitle="Where I practice & contribute" />
      <div className="platform-grid">
        {profile.platforms.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="platform-card"
            style={{ '--brand': p.color }}
          >
            <div className="platform-top">
              <span className="platform-name">{p.name}</span>
              <span className="platform-arrow">↗</span>
            </div>
            <span className="platform-handle">@{p.handle}</span>
            <span className="platform-stat">{p.stat}</span>
            <span className="platform-sub">{p.sub}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHead num="04" title="Projects" subtitle="Things I've built & contributed to" />
      <div className="projects-bento">
        {profile.projects.map((proj) => (
          <article key={proj.name} className={`project-tile ${proj.featured ? 'featured' : ''}`}>
            <div className="project-header">
              <div>
                <h3>{proj.name}</h3>
                <p className="project-tag">{proj.tagline}</p>
              </div>
              <span className="project-badge">{proj.status}</span>
            </div>
            <p className="project-desc">{proj.description}</p>
            <div className="project-footer">
              <div className="project-tech">
                {proj.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
              {proj.link && (
                <a href={proj.link} target="_blank" rel="noreferrer" className="project-link">
                  Open ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHead num="05" title="Experience" subtitle="Leadership, certs & education" />

      <div className="exp-grid">
        <div className="exp-col">
          <h3 className="col-title">Work & Leadership</h3>
          {profile.experience.map((exp) => (
            <div key={exp.role} className="exp-item">
              <div className="exp-item-head">
                <div>
                  <h4>{exp.role}</h4>
                  <p>{exp.org}</p>
                </div>
                <time>{exp.period}</time>
              </div>
              <ul>
                {exp.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="exp-col">
          <h3 className="col-title">Education</h3>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="edu-item">
              <div className="edu-head">
                <h4>{edu.degree}</h4>
                {edu.badge && <span className="edu-badge">{edu.badge}</span>}
              </div>
              <p>{edu.school}</p>
              <time>{edu.period}</time>
              <div className="edu-details">
                {edu.details.map((d) => <span key={d}>{d}</span>)}
              </div>
            </div>
          ))}

          <h3 className="col-title" style={{ marginTop: '2rem' }}>Certifications</h3>
          {profile.certifications.map((cert) => (
            <div key={cert.name} className="cert-item">
              <h4>{cert.name}</h4>
              <p>{cert.issuer} · {cert.date}</p>
              {cert.link && (
                <a href={cert.link} target="_blank" rel="noreferrer">View badge ↗</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact-box">
        <SectionHead num="06" title="Let's Connect" subtitle="Open to internships, freelance & collabs" />
        <p className="contact-desc">
          Have a project in mind or just want to talk code? Reach out — I typically respond within a day.
        </p>

        <div className="contact-row">
          <a href={`mailto:${profile.email}`} className="contact-main">
            <span className="contact-type">Email</span>
            <span className="contact-val">{profile.email}</span>
          </a>
          <a href={`tel:${profile.phone}`} className="contact-main">
            <span className="contact-type">Phone</span>
            <span className="contact-val">{profile.phone}</span>
          </a>
        </div>

        <div className="social-grid">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="social-link">
              {s.label} <span>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        <span className="mono">&lt;/&gt;</span> Built by {profile.name} · {new Date().getFullYear()}
      </p>
      <p className="footer-sub">React · Vite · Mirzapur, India</p>
    </footer>
  )
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Platforms />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
