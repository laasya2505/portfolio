import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import portrait from './assets/portrait.jpeg'
import { activities, contacts, education, experience, hackathons, name, projects, publications, skills } from './content.js'
import '../styles.css'

const pages = [
  ['index', 'Home', './'],
  ['experience', 'Experience', './experience/'],
  ['projects', 'Personal Projects', './projects/'],
  ['publications', 'Publications', './publications/'],
  ['contact', 'Contact', './contact/'],
]

const [emailAddress, emailHref] = contacts[0]

function ContactIcon({ type }) {
  const paths = {
    email: 'M3 5h18v14H3z M3 6l9 7 9-7',
    phone: 'M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5z',
    linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45z',
    github: 'M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1 1.3.99 3.26.58.1-.73.4-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.09v3.46c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75z',
  }
  const outline = type === 'email' || type === 'phone'
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={outline ? 'none' : 'currentColor'} stroke={outline ? 'currentColor' : undefined} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
      <path d={paths[type]} />
    </svg>
  )
}

function Layout({ page, children }) {
  const root = page === 'index' ? './' : '../'
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
  }, [theme])

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    localStorage.setItem('portfolio-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="site-name" href={root}>{name}</a>
          <nav aria-label="Main navigation">
            {pages.map(([id, label, href]) => (
              <a key={id} href={root + href.slice(2)} aria-current={page === id ? 'page' : undefined}>{label}</a>
            ))}
            <button className="theme-toggle" type="button" onClick={toggleTheme}>
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
          </nav>
        </div>
      </header>
      <main className="shell" id="main" tabIndex="-1">{children}</main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>{name}</span>
          <a href="#main">Back to top</a>
        </div>
      </footer>
    </>
  )
}

function Tags({ items }) {
  return <ul className="tags" role="list">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Activities({ id, title, entries }) {
  return (
    <section className="section split" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="activity-list">
        {entries.map(([label, description]) => (
          <details key={label}>
            <summary>{label}</summary>
            <p>{description}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <section className="hero home-hero" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="eyebrow">AI engineering &amp; applied data science</p>
          <h1 id="intro">{name}</h1>
          <p className="lead">M.S. in Data Science student at the University of Maryland, College Park.</p>
          <div className="actions">
            <a className="button" href="#about">About me</a>
            <a className="button button-secondary" href="./projects/">View personal projects</a>
          </div>
          <address className="hero-contacts" aria-label="Contact information">
            {contacts.map(([label, href, type]) => (
              <a className="contact-icon" key={type} href={href} aria-label={type === 'email' ? 'Email' : type === 'phone' ? 'Call' : label}>
                <ContactIcon type={type} />
              </a>
            ))}
          </address>
        </div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About Me</h2>
        <div className="about-content">
          <img className="about-portrait" src={portrait} alt={name} width="1200" height="1600" loading="lazy" decoding="async" />
          <div>
            <p>I’m pursuing an M.S. in Data Science at the University of Maryland, College Park. Before starting my master’s, I worked as an AI Software Engineer at EkamApps, where I built systems that verify documents and help businesses find new opportunities. My research spans adapting vision-language models for chest X-ray classification and using market basket analysis to identify products customers buy together. Outside of engineering, I’ve led logistics for CBIT Model United Nations and mentored students through machine learning and Flask bootcamps.</p>
            <div className="actions">
              <a className="text-link" href="./experience/">Explore experience</a>
              <a className="text-link" href="./publications/">Read about my publications</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="education">
        <h2 id="education">Education</h2>
        <div className="education-grid">
          {education.map(([school, degree, period]) => (
            <article className="card" key={school}>
              <p className="eyebrow">{period}</p>
              <h3>{school}</h3>
              <p>{degree}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split" aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <div>
          <p>As an AI Software Engineer at EkamApps, I worked directly with the CEO in a fast-moving startup, delivering AI systems that reduced document processing time by 80% and scaled business opportunity discovery across 614 council websites. Before that, I built backend services for video production as a Python Engineer Intern at VoopsAI.</p>
          <a className="text-link" href="./experience/">See work experience</a>
        </div>
      </section>

      <Activities id="activities" title="Extracurriculars" entries={activities} />
      <Activities id="hackathons" title="Hackathons" entries={hackathons} />

      <section className="section stack-section" aria-labelledby="stack">
        <h2 id="stack">Technical Stack</h2>
        <dl className="skill-grid">
          {skills.map(([category, items]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd><Tags items={items.split(', ')} /></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="card opportunities" aria-labelledby="opportunities-title">
        <div>
          <h2 id="opportunities-title">Open to Opportunities</h2>
          <p>I’m open to opportunities in AI engineering, machine learning, and applied data science. If you’re hiring or interested in collaborating, I’d love to hear from you.</p>
        </div>
        <a className="button" href="./contact/"><ContactIcon type="email" /> Email me</a>
      </section>
    </>
  )
}

function Highlights({ items }) {
  return <ul className="highlights">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Experience() {
  return (
    <>
      <header className="hero page-hero">
        <h1>Experience</h1>
        <p className="lead">Software engineering work in document AI, information retrieval, and video automation.</p>
      </header>
      <ol className="timeline" role="list">
        {experience.map(({ organization, title, period, summary, highlights, projects, stack }) => (
          <li key={organization} className="timeline-entry">
            <p className="eyebrow">{period}</p>
            <h2>{title}</h2>
            <p className="organization">{organization}</p>
            {summary && <p>{summary}</p>}
            {highlights && <Highlights items={highlights} />}
            {stack && <Tags items={stack} />}
            {projects && (
              <div className="work-grid">
                {projects.map(project => (
                  <details className="card" key={project.title}>
                    <summary>{project.title}</summary>
                    {project.summary && <p>{project.summary}</p>}
                    {project.highlights && <Highlights items={project.highlights} />}
                    {project.stack && <Tags items={project.stack} />}
                    {project.stackGroups && (
                      <dl className="project-stack">
                        {project.stackGroups.map(([category, items]) => (
                          <div key={category}>
                            <dt>{category}</dt>
                            <dd><Tags items={items} /></dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {project.url && <a className="text-link" href={project.url}>Visit {project.title}</a>}
                  </details>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}

function PaperLink({ publicationId }) {
  const paper = publications.find(({ id }) => id === publicationId)
  return paper?.paperUrl && (
    <a className="text-link" href={paper.paperUrl} aria-label={`Read paper: ${paper.title}`}>Read paper</a>
  )
}

function Projects() {
  return (
    <>
      <header className="hero page-hero">
        <h1>Personal Projects</h1>
        <p className="lead">Projects in applied machine learning, data analysis, and desktop software.</p>
      </header>
      <div className="project-grid">
        {projects.map(project => (
          <article className="card project-card" key={project.title}>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            {project.stack && <Tags items={project.stack} />}
            <div className="project-links">
              {project.url && <a className="text-link" href={project.url} aria-label={`View ${project.title} project`}>View project</a>}
              {project.publication && (
                <>
                  <a className="text-link" href={`../publications/#${project.publication}`}>View publication details</a>
                  <PaperLink publicationId={project.publication} />
                </>
              )}
              {project.repository && <a className="text-link" href={project.repository} aria-label={`View ${project.title} on GitHub`}>View on GitHub</a>}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function Publications() {
  return (
    <>
      <header className="hero page-hero">
        <h1>Publications</h1>
        <p className="lead">Conference papers on vision-language modeling and market basket analysis.</p>
      </header>
      <div className="publication-list">
        {publications.map(({ id, title, venue, date, summary }) => (
          <article className="card" id={id} key={id}>
            <p className="project-status">Published</p>
            <p className="eyebrow">{date}</p>
            <h2>{title}</h2>
            <p className="venue">{venue}</p>
            <details>
              <summary>Research summary</summary>
              <p>{summary}</p>
            </details>
            <PaperLink publicationId={id} />
          </article>
        ))}
      </div>
    </>
  )
}

function Contact() {
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
  const configured = VITE_EMAILJS_SERVICE_ID && VITE_EMAILJS_TEMPLATE_ID && VITE_EMAILJS_PUBLIC_KEY

  async function sendMessage(event) {
    event.preventDefault()
    if (!configured || sending) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const templateParams = {
      from_name: fields.get('name').trim(),
      reply_to: fields.get('email').trim(),
      subject: fields.get('subject').trim(),
      message: fields.get('message').trim(),
    }
    if (Object.values(templateParams).some(value => !value)) {
      setFeedback('Please fill in all four fields.')
      return
    }

    setSending(true)
    setFeedback('')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: VITE_EMAILJS_SERVICE_ID,
          template_id: VITE_EMAILJS_TEMPLATE_ID,
          user_id: VITE_EMAILJS_PUBLIC_KEY,
          template_params: templateParams,
        }),
      })
      if (!response.ok) throw new Error('Email service rejected the message')
      form.reset()
      setFeedback('Message sent. Thank you for reaching out.')
    } catch {
      setFeedback('Your message could not be sent. Try again or use the email link.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <header className="hero page-hero">
        <h1>Contact</h1>
        <p className="lead">Get in touch about roles, research collaborations, or projects.</p>
      </header>
      <div className="contact-grid">
        <form className="card contact-form" onSubmit={sendMessage} aria-labelledby="compose-title">
          <h2 id="compose-title">Compose an email</h2>
          <p>To <a href={emailHref}>{emailAddress}</a></p>
          <label>Your name <input name="name" autoComplete="name" required maxLength="100" /></label>
          <label>Your email <input name="email" type="email" autoComplete="email" required maxLength="254" /></label>
          <label>Subject <input name="subject" required maxLength="150" /></label>
          <label>Message <textarea name="message" rows="6" required maxLength="1500" /></label>
          <button className="button" type="submit" disabled={!configured || sending}>
            {sending ? 'Sending…' : 'Send'}
          </button>
          {!configured && <p>Online sending is currently unavailable. You can <a href={emailHref}>email me directly</a>.</p>}
          <p role="status">{feedback}</p>
        </form>
        <aside className="card contact-details" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title">Contact details</h2>
          <address>
            {contacts.map(([label, href, type]) => (
              <a key={type} href={href}><ContactIcon type={type} /> {label}</a>
            ))}
          </address>
        </aside>
      </div>
    </>
  )
}

const page = document.body.dataset.page
const Page = { index: Home, experience: Experience, projects: Projects, publications: Publications, contact: Contact }[page]

createRoot(document.getElementById('root')).render(<Layout page={page}><Page /></Layout>)
