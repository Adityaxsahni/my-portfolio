import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Menu, Terminal, X } from 'lucide-react'
import { Game } from './Game'

const experience = [
  {
    period: '2023 — 2027', company: 'Government Engineering College, Gopalganj', role: 'B.Tech, CSE (Artificial Intelligence)',
    location: 'Gopalganj, Bihar · 4th year',
    body: 'Studying computer science with a focus on AI, building a strong base in data structures, algorithms, and how real systems work.',
    impact: ['Coursework in AI/ML, neural networks, DBMS and computer networks', 'Regular DSA practice in C++ (LeetCode)'],
    stack: ['C/C++', 'DSA', 'AI/ML', 'DBMS', 'Computer Networks'],
  },
  {
    period: '2026 — PRESENT', company: 'AI & Computer Vision Projects', role: 'AI Developer',
    location: 'Patna, Bihar · Independent',
    body: 'Building AI systems for problems around me: city traffic, road damage, and crop disease.',
    impact: ['ITMS Gopalganj: AI traffic management prototype tested on three real road videos', 'CivicPulse: YOLO-based pothole detection with deduplication and priority scoring', 'CropCare: offline leaf-disease model; real-world accuracy raised from 31.5% to 57.3%'],
    stack: ['Python', 'YOLO', 'TensorFlow', 'FastAPI', 'Computer Vision'],
  },
  {
    period: '2026 — PRESENT', company: 'Full-Stack & Real-Time Projects', role: 'Full-Stack Developer',
    location: 'Patna, Bihar · Independent',
    body: 'Designing and shipping full-stack products, from database and APIs to the interface, deployment and load testing.',
    impact: ['NoteMind: RAG study assistant with cited answers, load-tested at 10,000 concurrent users', 'FamilyLive Connect: system design and NestJS backend for real-time location sharing', 'Bharat Open World: a 3D open-world browser game built with three.js and Blender'],
    stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'three.js'],
  },
]

const skillGroups = [
  { label: 'LANGUAGES', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { label: 'WEB & BACKEND', items: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'NestJS', 'FastAPI', 'Prisma'] },
  { label: 'AI / ML', items: ['Machine Learning', 'Neural Networks (ANNs)', 'Computer Vision', 'YOLO', 'TensorFlow', 'RAG / LLMs'] },
  { label: 'DATA, TOOLS & CS', items: ['PostgreSQL', 'pgvector', 'Redis', 'Docker', 'Git', 'DSA', 'DBMS', 'Computer Networks'] },
]

const gh = (repo: string) => `https://github.com/Adityaxsahni/${repo}`

const projects: { number: string; name: string; type: string; description: string; outcome: string; tags: string[]; code: string; live?: string }[] = [
  { number: '01', name: 'CivicPulse', type: 'AI CIVIC PLATFORM', description: 'Residents report potholes and civic issues in under a minute. AI classifies them and estimates severity, duplicates merge on their own, and city staff work from a ranked priority queue with hotspot maps.', outcome: 'Explainable 0–100 priority score + DBSCAN hotspots', tags: ['Next.js', 'Prisma', 'PostgreSQL', 'YOLO', 'FastAPI', 'Leaflet'], code: gh('road-pothole-civic-issue-detector'), live: 'https://civicpulse-9nkf.onrender.com' },
  { number: '02', name: 'NoteMind', type: 'RAG / AI STUDY TOOL', description: 'Ask questions about your own college notes, typed or handwritten, and get streamed answers that cite the page each statement came from, plus auto-generated quizzes.', outcome: 'Load-tested at 10,000 concurrent users', tags: ['FastAPI', 'pgvector', 'Redis', 'Next.js', 'LLMs'], code: gh('notemind') },
  { number: '03', name: 'ITMS Gopalganj', type: 'AI TRAFFIC MANAGEMENT', description: 'Prototype AI traffic system for Gopalganj, Bihar: detect, alert, adapt. Includes a junction replay, a camera AI demo, and fixed vs smart signal timing compared.', outcome: 'Tested on three real road videos', tags: ['Computer Vision', 'AI', 'Smart Signals'], code: gh('ITMS-Gopalganj-demo'), live: 'https://adityaxsahni.github.io/ITMS-Gopalganj-demo/' },
  { number: '04', name: 'Bharat Open World', type: '3D BROWSER GAME', description: "An open-world game on India's Konkan coast: two cities, a port, a bullet train, ferries, traffic, and thirty residents who live out a full day. Includes a story mode.", outcome: 'Modelled in Blender, runs in real time', tags: ['three.js', 'Blender', 'JavaScript', 'WebGL'], code: gh('bharat-open-world') },
  { number: '05', name: 'CropCare', type: 'OFFLINE AI / ANDROID', description: 'An offline Android app that spots 14 diseases in tomato, potato and maize leaves from one photo, and explains what to do in Hindi and English, with spoken Hindi.', outcome: 'Real-world accuracy raised 31.5% → 57.3%', tags: ['TensorFlow', 'TFLite', 'React Native', 'FastAPI'], code: gh('cropcare') },
  { number: '06', name: 'FamilyLive Connect', type: 'REAL-TIME PLATFORM', description: 'System design and backend for real-time family location sharing: family circles, live GPS on a map, messaging, geofencing and SOS alerts.', outcome: 'Architecture docs + NestJS backend', tags: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'WebSockets'], code: gh('familylive-connect') },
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
        {[{ label: 'play', href: '#play' }, { label: 'work', href: '#work' }, { label: 'about', href: '#about' }, { label: 'skills', href: '#skills' }, { label: 'experience', href: '#experience' }, { label: 'contact', href: '#contact' }].map((item) => <a key={item.label} className={activeSection === item.href.slice(1) ? 'active' : ''} href={item.href} onClick={closeMenu}>{item.label}</a>)}
      </div>
      <a className="nav-status" href="mailto:adityacsc99@gmail.com"><span className="status-dot" /> QUICK CONNECT</a>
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

      <section id="about" className="section-pad about-section"><SectionHeading eyebrow="01 / THE NARRATIVE" title="A builder's mindset." copy="A CSE (AI) student who learns by building: AI models, full-stack apps, and the systems that connect them." />
        <div className="about-grid reveal"><div className="about-quote">“The best projects start with a problem you can <span>see.</span>”</div><div className="about-text"><p>I’m Aditya Kumar, a 4th-year B.Tech CSE (AI) student at Government Engineering College, Gopalganj, based in Patna, Bihar. I like building software for problems I can see around me.</p><p>That has meant an AI traffic system for Gopalganj, pothole detection for city roads, an offline crop-disease app for farmers, and a study assistant that answers questions from college notes with citations.</p><p>Right now I’m going deeper into AI/ML, neural networks, DBMS and computer networks, and keeping my DSA sharp in C/C++.</p><a className="text-link" href="mailto:adityacsc99@gmail.com">Say hello <ArrowUpRight size={16} /></a></div></div>
        <div className="stats reveal"><div><strong>4th</strong><span>YEAR CSE (AI)<br />UNDERGRAD</span></div><div><strong>06</strong><span>PROJECTS<br />SHIPPED</span></div><div><strong>∞</strong><span>QUESTIONS<br />STILL OPEN</span></div></div>
      </section>

      <section id="experience" className="section-pad experience-section"><SectionHeading eyebrow="02 / EDUCATION & BUILDING" title="Where the work happens." copy="My degree, and the AI and full-stack projects I build alongside it." />
        <div className="experience-list">{experience.map((item, index) => <article className="experience-item reveal" key={item.company}><div className="experience-index">0{index + 1}</div><div className="experience-main"><div className="experience-top"><div><p className="company">{item.company}</p><h3>{item.role}</h3></div><span className="period">{item.period}</span></div><p className="location">{item.location}</p><p className="experience-body">{item.body}</p><ul>{item.impact.map((point) => <li key={point}>{point}</li>)}</ul><div className="tags">{item.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section id="skills" className="section-pad skills-section"><SectionHeading eyebrow="03 / TECHNICAL PROWESS" title="A considered stack." copy="Tools are a means to an end. I choose the ones that keep the feedback loop short and the product dependable." /><div className="skills-grid reveal">{skillGroups.map((group) => <div className="skill-group" key={group.label}><p className="skill-label">{group.label}</p><div className="skill-items">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>

      <section id="work" className="section-pad work-section"><SectionHeading eyebrow="04 / SELECTED WORK" title="Small systems. Real outcomes." copy="Things I’ve built across AI, full-stack web, and real-time systems, from civic tech to a 3D open-world game." /><div className="project-grid">{projects.map((project) => <article className="project-card reveal" key={project.number}><div className="project-top"><span>{project.number}</span><ArrowUpRight size={18} /></div><p className="project-type">{project.type}</p><h3><a className="project-title-link" href={project.code} target="_blank" rel="noreferrer">{project.name}</a></h3><p className="project-description">{project.description}</p><p className="project-outcome">↳ {project.outcome}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.code} target="_blank" rel="noreferrer"><Github size={14} /> Code</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}</div></article>)}</div><div className="work-more reveal"><a className="button button-primary" href="https://github.com/Adityaxsahni?tab=repositories" target="_blank" rel="noreferrer">All repositories on GitHub <ArrowUpRight size={16} /></a></div></section>

      <section id="contact" className="section-pad contact-section"><div className="contact-content reveal"><p className="eyebrow">05 / LET’S BUILD SOMETHING TOGETHER</p><h2>Have a problem<br />worth <em>solving?</em></h2><p>I’m always open to thoughtful conversations, ambitious products, and work that has a point of view.</p><a className="button button-primary" href="mailto:adityacsc99@gmail.com">Start a conversation <Mail size={16} /></a></div><div className="contact-links reveal"><a href="mailto:adityacsc99@gmail.com"><Mail size={18} />Gmail</a><a href="https://github.com/Adityaxsahni" target="_blank" rel="noreferrer"><Github size={18} />GitHub</a><a href="https://www.linkedin.com/in/aditya-sahani-446b662a8/" target="_blank" rel="noreferrer"><Linkedin size={18} />Linkedin</a></div></section>
    </main>

    <footer className="footer section-pad"><a className="brand" href="https://aditya.is.dev/"><span>AK</span><i>ADITYA KUMAR</i></a><p>© 2026 ADITYA KUMAR. BUILT WITH INTENTION.</p><a className="back-top" href="#home">BACK TO TOP <ArrowUp size={14} /></a></footer>
  </div>
}