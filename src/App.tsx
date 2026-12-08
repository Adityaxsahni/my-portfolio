import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Menu, Terminal, X } from 'lucide-react'
import { Game } from './Game'

const experience = [
  {
    period: '2024 — PRESENT', company: 'Freelance / Independent', role: 'Software Engineer',
    location: 'India · Remote',
    body: 'Designing and shipping focused digital products for people who care about speed, clarity, and craft.',
    impact: ['Built full-stack applications from brief to production', 'Created reusable UI systems with attention to performance'],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    period: '2022 — 2024', company: 'Product Engineering', role: 'Full-Stack Developer',
    location: 'Bengaluru, India',
    body: 'Worked across product, platform, and data layers to turn ambiguous problems into dependable software.',
    impact: ['Improved core workflows through thoughtful frontend architecture', 'Designed APIs and data models for evolving products'],
    stack: ['JavaScript', 'Python', 'REST APIs', 'AWS'],
  },
  {
    period: '2021 — 2022', company: 'Early Career', role: 'Engineer & Builder',
    location: 'India',
    body: 'Built a strong foundation in computer science, systems thinking, and the habit of learning in public.',
    impact: ['Shipped experiments across web, automation, and developer tooling', 'Translated ideas into useful, testable prototypes'],
    stack: ['Python', 'C++', 'Git', 'SQL'],
  },
]

const skillGroups = [
  { label: 'LANGUAGES', items: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL'] },
  { label: 'WEB & FRAMEWORKS', items: ['React', 'Next.js', 'Node.js', 'Express', 'Tailwind CSS'] },
  { label: 'DATA & CLOUD', items: ['PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Redis'] },
  { label: 'PRACTICE', items: ['System design', 'API design', 'Testing', 'CI/CD', 'Observability'] },
]

const projects = [
  { number: '01', name: 'CivicPulse', type: 'AI · CIVIC TECH', description: 'Citizens report potholes and civic issues in under a minute; AI classifies them and rates severity, duplicates merge automatically, and city staff work from a ranked priority queue.', outcome: 'Live demo · YOLO detection, DBSCAN hotspots', tags: ['Next.js', 'Prisma', 'PostgreSQL', 'YOLO'], href: 'https://civicpulse-9nkf.onrender.com' },
  { number: '02', name: 'NoteMind', type: 'RAG · AI STUDY TOOL', description: 'Ask questions about your own college notes and get streamed answers with page-level citations, plus auto-generated quizzes. Works with handwritten notes too.', outcome: 'Load-tested at 10,000 concurrent users', tags: ['FastAPI', 'pgvector', 'Redis', 'Next.js'], href: 'https://github.com/Adityaxsahni/notemind' },
  { number: '03', name: 'ITMS', type: 'AI · TRAFFIC SYSTEMS', description: 'An AI traffic management prototype for Gopalganj, Bihar: camera-based detection, a live junction replay, and smart vs fixed signal timing tested on real road videos.', outcome: 'Live demo · Detect. Alert. Adapt.', tags: ['Computer Vision', 'Python', 'HTML'], href: 'https://adityaxsahni.github.io/ITMS-Gopalganj-demo/' },
  { number: '04', name: 'CropCare', type: 'ML · MOBILE', description: 'An offline Android app that spots 14 diseases on tomato, potato and maize leaves from one photo and explains what to do in Hindi and English, with spoken Hindi.', outcome: 'Real-world accuracy raised from 31.5% to 57.3%', tags: ['TensorFlow', 'TFLite', 'React Native', 'FastAPI'], href: 'https://github.com/Adityaxsahni/cropcare' },
  { number: '05', name: 'Bharat Open World', type: '3D · BROWSER GAME', description: 'An open-world game on India’s Konkan coast that runs in the browser: two cities, trains, ferries, traffic and thirty residents who live out a full day.', outcome: 'Modelled in Blender, rendered in real time', tags: ['three.js', 'JavaScript', 'Blender'], href: 'https://github.com/Adityaxsahni/bharat-open-world' },
  { number: '06', name: 'FamilyLive', type: 'REAL-TIME PLATFORM', description: 'The architecture and backend for a family location-sharing app: live GPS, family circles, messaging, geofenced safe zones and an SOS flow.', outcome: 'System design + NestJS backend scaffold', tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'WebSockets'], href: 'https://github.com/Adityaxsahni/familylive-connect' },
  { number: '07', name: 'This Portfolio', type: 'WEB · PERSONAL SITE', description: 'The site you’re on: a React and TypeScript portfolio with a playable platform game built in, deployed to GitHub Pages by a CI workflow.', outcome: 'Auto-deploys on every push to main', tags: ['React', 'TypeScript', 'Vite', 'GitHub Actions'], href: 'https://github.com/Adityaxsahni/my-portfolio' },
  { number: '08', name: 'College Website', type: 'WEB · FRONTEND', description: 'A website for my college, built from scratch with plain HTML, CSS and JavaScript.', outcome: 'Where my web development started', tags: ['HTML', 'CSS', 'JavaScript'], href: 'https://github.com/Adityaxsahni/My-college-website' },
  { number: '09', name: 'C Programs', type: 'FUNDAMENTALS', description: '22 C programs covering the basics: loops, conditionals, factorials, Fibonacci series, prime numbers, a simple calculator and more.', outcome: 'Foundations of problem solving in C', tags: ['C', 'Algorithms', 'Problem Solving'], href: 'https://github.com/Adityaxsahni/CODExAMEYA-9015' },
]

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <div className="section-heading reveal"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p className="section-copy">{copy}</p></div>
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id], header[id]')
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting)
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-30% 0px -60% 0px' })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell">
    <div className="noise" aria-hidden="true" />
    <nav className={`nav ${menuOpen ? 'menu-open' : ''}`} aria-label="Primary navigation">
      <a className="brand" href="https://aditya.is.dev/" onClick={closeMenu}><span>AK</span><i>ADITYA KUMAR</i></a>
      <div className="nav-links">
        {[{ label: 'play', href: '#play' }, { label: 'work', href: '#work' }, { label: 'about', href: '#about' }, { label: 'skills', href: '#skills' }, { label: 'blog', href: '#experience' }, { label: 'contact', href: '#contact' }].map((item) => <a key={item.label} className={activeSection === item.href.slice(1) ? 'active' : ''} href={item.href} onClick={closeMenu}>{item.label}</a>)}
      </div>
      <a className="nav-status" href="mailto:hello@adityakumar.dev"><span className="status-dot" /> QUICK CONNECT</a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
    </nav>

    <header id="home" className="hero section-pad">
      <div className="hero-copy reveal is-visible">
        <p className="eyebrow">SOFTWARE ENGINEER <span>/</span> BUILDER <span>/</span> CURIOUS MIND</p>
        <h1>SOFTWARE<br /><span>ENGINEER<span className="hero-dot">.</span></span><br /><em>BUILDER<span className="hero-dot">.</span></em><br /><span>SCALER<span className="hero-dot">.</span></span></h1>
        <p className="hero-description">I’m Aditya Kumar, a software engineer focused on building clear, resilient products and the systems behind them.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">View selected work <ArrowDown size={16} /></a><a className="terminal-badge" href="#contact"><Terminal size={18} /> terminal <ArrowUpRight size={14} /></a><a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16} /></a></div>
      </div>
      <div className="hero-aside reveal is-visible">
        <div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}profile.png`} alt="Professional portrait of Aditya Kumar" /><span className="portrait-label">PORTRAIT / 2026</span></div>
        <div className="hero-meta"><span>01</span><p>Building from<br /><strong>first principles</strong></p><span className="arrow-mark">↘</span></div>
      </div>
      <div className="hero-bottom"><span>BASED IN INDIA</span><span>SCROLL TO EXPLORE <ArrowDown size={14} /></span><span>AVAILABLE / 2026</span></div>
    </header>

    <main>
      <section id="play" className="section-pad game-section"><SectionHeading eyebrow="00 / A PLAYABLE BUILD" title="Take a quick detour." copy="A tiny platform run for the curious. Jump, dodge, collect a little code, and see what score you can ship." /><Game /></section>

      <section id="about" className="section-pad about-section"><SectionHeading eyebrow="01 / THE NARRATIVE" title="A builder's mindset." copy="The best software is felt before it is noticed: clear in its purpose, calm under pressure, and designed to make the difficult feel natural." />
        <div className="about-grid reveal"><div className="about-quote">“Good engineering is a practice of making things <span>understandable.</span>”</div><div className="about-text"><p>I enjoy the space between an idea and the thing that actually works. My work moves across interfaces, APIs, and the decisions that connect them.</p><p>I care about simple systems, useful abstractions, and leaving codebases better than I found them. Lately, I’m exploring resilient product architecture and the details that make software feel human.</p><a className="text-link" href="mailto:hello@adityakumar.dev">Say hello <ArrowUpRight size={16} /></a></div></div>
        <div className="stats reveal"><div><strong>05+</strong><span>YEARS LEARNING<br />& BUILDING</span></div><div><strong>09</strong><span>PROJECTS<br />ON GITHUB</span></div><div><strong>∞</strong><span>QUESTIONS<br />STILL OPEN</span></div></div>
      </section>

      <section id="experience" className="section-pad experience-section"><SectionHeading eyebrow="02 / PROFESSIONAL TENURE" title="Where the work happened." copy="A selection of roles and seasons that shaped how I think, collaborate, and ship." />
        <div className="experience-list">{experience.map((item, index) => <article className="experience-item reveal" key={item.company}><div className="experience-index">0{index + 1}</div><div className="experience-main"><div className="experience-top"><div><p className="company">{item.company}</p><h3>{item.role}</h3></div><span className="period">{item.period}</span></div><p className="location">{item.location}</p><p className="experience-body">{item.body}</p><ul>{item.impact.map((point) => <li key={point}>{point}</li>)}</ul><div className="tags">{item.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section id="skills" className="section-pad skills-section"><SectionHeading eyebrow="03 / TECHNICAL PROWESS" title="A considered stack." copy="Tools are a means to an end. I choose the ones that keep the feedback loop short and the product dependable." /><div className="skills-grid reveal">{skillGroups.map((group) => <div className="skill-group" key={group.label}><p className="skill-label">{group.label}</p><div className="skill-items">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>

      <section id="work" className="section-pad work-section"><SectionHeading eyebrow="04 / PROJECTS ON GITHUB" title="Small systems. Real outcomes." copy="Things I’ve built with AI, real-time systems and the web, from civic tech and traffic management to study tools, a browser game and the fundamentals I started with." /><div className="project-grid">{projects.map((project) => <a className="project-card reveal" href={project.href} target="_blank" rel="noreferrer" key={project.number}><div className="project-top"><span>{project.number}</span><ArrowUpRight size={18} /></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><p className="project-outcome">↳ {project.outcome}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></a>)}</div><div className="work-more reveal"><a className="button button-primary" href="https://github.com/Adityaxsahni?tab=repositories" target="_blank" rel="noreferrer"><Github size={18} /> All repositories on GitHub</a></div></section>

      <section id="contact" className="section-pad contact-section"><div className="contact-content reveal"><p className="eyebrow">05 / LET’S BUILD SOMETHING TOGETHER</p><h2>Have a problem<br />worth <em>solving?</em></h2><p>I’m always open to thoughtful conversations, ambitious products, and work that has a point of view.</p><a className="button button-primary" href="mailto:hello@adityakumar.dev">Start a conversation <Mail size={16} /></a></div><div className="contact-links reveal"><a href="mailto:adityacsc99@gmail.com"><Mail size={18} />Gmail</a><a href="https://github.com/Adityaxsahni" target="_blank" rel="noreferrer"><Github size={18} />GitHub</a><a href="https://www.linkedin.com/in/aditya-sahani-446b662a8/" target="_blank" rel="noreferrer"><Linkedin size={18} />Linkedin</a></div></section>
    </main>

    <footer className="footer section-pad"><a className="brand" href="https://aditya.is.dev/"><span>AK</span><i>ADITYA KUMAR</i></a><p>© 2026 ADITYA KUMAR. BUILT WITH INTENTION.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUp size={14} /></a></footer>
  </div>
}