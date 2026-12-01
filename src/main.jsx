import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Download, MoveUpRight, Command, Cpu, Workflow, Layers3,
  Database, Code2, Sparkles, ExternalLink, ChevronRight, Volume2, VolumeX, Command as CommandIcon, Award, GraduationCap, Terminal, Play, Pause
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01", name: "RAGForge", type: "DOCUMENT INTELLIGENCE", period: "JUN — JUL 2026",
    description: "A retrieval-augmented generation workspace that turns complex documents into useful, grounded answers.",
    stack: ["React", "FastAPI", "LangChain", "ChromaDB"],
    accent: "paper", mark: "R",
    detail: "Upload PDF, DOCX, TXT and Markdown documents, retrieve relevant context, and work across multiple LLM providers.",
    live: "https://ragforge-frontend.onrender.com",
    github: "https://github.com/Lavanyakunche76/ragforge",
    visual: "rag",
    problem: "Long documents are difficult to explore when useful answers are buried across many pages. The goal is to make document knowledge searchable and conversational without losing the source context.",
    architecture: ["Document upload", "Text extraction & chunking", "Embedding + ChromaDB", "Relevant context retrieval", "LLM response"],
    engineering: ["Multi-format ingestion for PDF, DOCX, TXT and Markdown", "Retrieval flow built with LangChain and ChromaDB", "Provider switching across Gemini, Anthropic and OpenAI", "Tool-enabled workflow with document retrieval and calculator actions", "JWT-based access and a FastAPI backend"],
    decisions: "Gemini embeddings are used for the hosted deployment so the application can run within the constraints of the available hosting environment. The design keeps model-provider integration separate from the retrieval workflow.",
    learnings: "A useful RAG experience depends on more than connecting an LLM: ingestion quality, chunking, retrieval relevance, prompt boundaries and clear source-grounded responses all matter.",
    outcomes: [{ label: "Retrieval hit rate", before: "70%", after: "82%" }, { label: "Average response", before: "3.5s", after: "2.8s" }, { label: "Valid structured outputs", before: "85%", after: "93%" }]
  },
  {
    number: "02", name: "AgentPilot Studio", type: "MULTI-AGENT SYSTEMS", period: "NOV — DEC 2025",
    description: "A workspace for designing and orchestrating collaborative AI agent workflows.",
    stack: ["Python", "LangGraph", "LLMs", "Tool Calling"],
    accent: "orbit", mark: "A",
    detail: "Explores agent coordination, task routing, tool execution and multi-step workflow design.",
    live: "https://agentpilot-studio.onrender.com",
    github: "https://github.com/Lavanyakunche76/AgentPilot-Studio",
    visual: "agents",
    problem: "Agentic applications become difficult to reason about when tasks, tools and hand-offs are hidden inside one large chain. AgentPilot Studio explores a clearer way to coordinate multi-step AI work.",
    architecture: ["User task", "Workflow orchestration", "Specialist agents", "Tool execution", "Combined result"],
    engineering: ["Multi-agent workflow concepts", "LangGraph-oriented orchestration", "Tool calling and function execution", "Task routing and step-by-step coordination", "A workspace-style interface for exploring agent flows"],
    decisions: "The project emphasizes explicit workflow stages and visible hand-offs so an agent's work can be inspected and improved rather than treated as a black box.",
    learnings: "Agent systems need clear responsibilities, bounded tools, observable transitions and sensible failure handling. Adding more agents does not automatically make a workflow better.",
    outcomes: [{ label: "Successful workflow execution", before: "80%", after: "90%" }, { label: "Workflow failures", before: "15%", after: "8%" }]
  },
  {
    number: "03", name: "Health Insights Agent", type: "HEALTHCARE DOCUMENT AI", period: "JAN — FEB 2026",
    description: "An AI-assisted report analysis experience designed to make lengthy medical documents easier to understand.",
    stack: ["Python", "LLMs", "Document AI"],
    accent: "health", mark: "H",
    detail: "Processes long-form report content and organizes extracted information into readable insights. Not a substitute for professional medical advice.",
    live: "https://health-insights-agent.onrender.com",
    github: "https://github.com/Lavanyakunche76/Health-Insights-Agent",
    visual: "health",
    problem: "Long health reports can be hard to navigate. This project explores how AI can help organize report information into a more readable summary while making clear that it is not a medical diagnosis.",
    architecture: ["Report upload", "Document parsing", "Content analysis", "Structured insight generation", "Readable report view"],
    engineering: ["Long-document processing for reports up to 50 pages", "LLM-assisted extraction and summarization", "Structured presentation of report observations", "A user-facing flow designed around document understanding", "Safety framing that keeps professional medical advice central"],
    decisions: "The experience is positioned as a document-understanding aid, not a diagnostic system. The interface should communicate uncertainty and encourage users to discuss medical decisions with qualified professionals.",
    learnings: "In sensitive domains, clarity and responsible boundaries are part of the engineering—not an afterthought.",
    outcomes: [{ label: "Relevant-document retrieval", before: "70%", after: "83%" }, { label: "Successful test-report processing", before: "85%", after: "93%" }]
  },
  {
    number: "04", name: "NexusOps AI", type: "AI OBSERVABILITY",
    description: "An operations-focused AI dashboard concept for bringing signals, visibility and workflow context together.",
    stack: ["AI", "Analytics", "Web"],
    accent: "nexus", mark: "N",
    detail: "A dashboard experience focused on AI observability and presales operations.",
    live: "https://nexusops-ai-five.vercel.app",
    github: "",
    visual: "nexus",
    problem: "AI operations and presales workflows can involve many disconnected signals. NexusOps AI is a dashboard concept for bringing operational visibility and workflow context into one interface.",
    architecture: ["Operational signals", "Data organization", "Observability dashboard", "Visual indicators", "Decision support"],
    engineering: ["Dashboard-first information hierarchy", "AI observability and presales-oriented views", "Visual summaries for operational context", "A responsive web interface", "Focused presentation of high-level signals"],
    decisions: "The project is presented as an observability dashboard experience. Specific integrations and production monitoring capabilities should only be claimed where they are implemented and verifiable.",
    learnings: "Dashboards work best when they reduce cognitive load: show the most important signal first, keep related context nearby and avoid decorative complexity.",
    outcomes: []
  }
];

const expertise = [
  { icon: Cpu, title: "Generative AI", desc: "LLM applications, prompt design, embeddings and model integrations." },
  { icon: Workflow, title: "Agentic systems", desc: "Multi-step workflows, tool calling, orchestration and LangGraph." },
  { icon: Database, title: "Retrieval systems", desc: "RAG pipelines, vector search, document processing and grounding." },
  { icon: Code2, title: "Backend engineering", desc: "Python, FastAPI, REST APIs, SQL and service-oriented development." }
];

function ProjectVisual({ project }) {
  return <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
    <img src={`/images/${project.visual === "rag" ? "ragforge-hd" : project.visual === "agents" ? "agentpilot-hd" : project.visual === "health" ? "health-insights-hd" : "nexusops-hd"}.png`} alt={`${project.name} concept artwork`} />
    <div className="visual-overlay" />
    <div className="visual-index">{project.number} / SELECTED WORK</div>
    <div className="visual-caption">EXPLORE THE BUILD <span>↗</span></div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [musicOn, setMusicOn] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const audioRef = useRef(null);
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".section-heading, .project-card, .work-note, .about-quote, .about-body, .expertise-item, .toolkit, .timeline-row, .contact-inner > * , .intro-inner > *, .case-study-intro, .case-study-block"
    );
    targets.forEach((el, index) => {
      el.classList.add("reveal-on-scroll");
      el.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    targets.forEach((el) => observer.observe(el));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
    const onPointerMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    // High-end 3D tilt and magnetic pointer response for desktop project cards.
    const cards = document.querySelectorAll(".project-card");
    const onCardMove = (event) => {
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--tilt-x", `${(0.5 - py) * 7}deg`);
      card.style.setProperty("--tilt-y", `${(px - 0.5) * 9}deg`);
      card.style.setProperty("--spot-x", `${px * 100}%`);
      card.style.setProperty("--spot-y", `${py * 100}%`);
      card.classList.add("is-hovered");
    };
    const onCardLeave = (event) => {
      event.currentTarget.style.setProperty("--tilt-x", "0deg");
      event.currentTarget.style.setProperty("--tilt-y", "0deg");
      event.currentTarget.classList.remove("is-hovered");
    };
    cards.forEach(card => {
      card.addEventListener("pointermove", onCardMove);
      card.addEventListener("pointerleave", onCardLeave);
    });
    const onKeyDown = (event) => {
      if (event.key === "Escape") { setActiveProject(null); setCommandOpen(false); }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setCommandOpen(v => !v); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateProgress);
      cards.forEach(card => { card.removeEventListener("pointermove", onCardMove); card.removeEventListener("pointerleave", onCardLeave); });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    if (!audioRef.current) return;
    if (musicOn) audioRef.current.play().catch(() => setMusicOn(false));
    else audioRef.current.pause();
  }, [musicOn]);
  const jumpTo = (id) => { setCommandOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  useEffect(() => {
    if (!activeProject) return;
    const timer = requestAnimationFrame(() => {
      const nodes = document.querySelectorAll(".case-study-modal .case-study-content > section, .case-study-modal .case-study-footer");
      nodes.forEach((node, index) => {
        node.classList.add("case-reveal");
        node.style.setProperty("--case-delay", `${index * 110}ms`);
        requestAnimationFrame(() => node.classList.add("case-in"));
      });
    });
    return () => cancelAnimationFrame(timer);
  }, [activeProject]);

  return <div className="site-shell">
    <audio ref={audioRef} src="/audio/lavanya-ambient-loop.wav" loop preload="none" />
    <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} />
    <div className="ambient-grid" aria-hidden="true"/><div className="cursor-aura" aria-hidden="true"/>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="topline"><span>PORTFOLIO / 2026</span><span>AI ENGINEER <i className="status-dot"/> OPEN TO CONVERSATIONS</span><span>INDIA · WORKING GLOBALLY</span></div>
    <header className="nav">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">LK</span><span>LAVANYA KUNCHE<small>AI ENGINEER</small></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a className={activeSection === "work" ? "active" : ""} href="#work" onClick={closeMenu}>Selected work <sup>04</sup></a>
        <a className={activeSection === "about" ? "active" : ""} href="#about" onClick={closeMenu}>About</a>
        <a className={activeSection === "expertise" ? "active" : ""} href="#expertise" onClick={closeMenu}>Expertise</a>
        <a className={activeSection === "experience" ? "active" : ""} href="#experience" onClick={closeMenu}>Experience</a><a className={activeSection === "credentials" ? "active" : ""} href="#credentials" onClick={closeMenu}>Credentials</a>
        <a className="nav-social" href="https://github.com/Lavanyakunche76" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a className="nav-social" href="https://www.linkedin.com/in/lavanya-kunche-033504368" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a className="nav-contact" href="/Lavanya-Kunche-Resume.pdf" download>Resume <Download size={14}/></a><a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <div className="experience-controls">
      <button className={`sound-toggle ${musicOn ? "sound-on" : ""}`} onClick={() => setMusicOn(v => !v)} aria-label={musicOn ? "Turn background music off" : "Turn background music on"}>{musicOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}<span>{musicOn ? "SOUND ON" : "SOUND OFF"}</span><i className="sound-bars"><b/><b/><b/><b/></i></button>
      <button className="command-trigger" onClick={() => setCommandOpen(true)}><CommandIcon size={14}/> <span>QUICK NAV</span><kbd>⌘ K</kbd></button>
    </div>
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-meta"><span><i className="status-dot"/> AVAILABLE FOR THE RIGHT OPPORTUNITY</span><span>01 — INTRODUCTION</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">HELLO, I'M LAVANYA.</p>
            <h1 className="name-title">Lavanya<br/><em>Kunche</em><span className="period">.</span></h1>
            <p className="hero-role">AI ENGINEER <i/> GENERATIVE AI <i/> AGENTIC SYSTEMS</p>
            <div className="hero-bottom">
              <p className="hero-description">I build intelligent systems that turn complex ideas into useful products — from retrieval pipelines to agentic workflows and dependable backend services.</p>
              <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="button button-outline" href="/Lavanya-Kunche-Resume.pdf" target="_blank" rel="noreferrer">View resume <Download size={15}/></a><a className="text-link" href="#about">A little about me <ArrowDownRight size={15}/></a></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-coordinate">AI / SYSTEMS<br/><b>16° 32′ N</b><br/>BUILDING IN PUBLIC</div>
            <div className="hero-scanline"/><div className="hero-particle-field" aria-hidden="true"/>
            <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/>
            <div className="portrait-glow"/><img className="hero-portrait" src="/images/lavanya-portrait-alt.png" alt="Portrait of Lavanya Kunche" />
            <div className="portrait-card"><span>✳</span><div><b>2026 GRADUATE</b><small>COMPUTER SCIENCE</small></div></div>
            <div className="portrait-caption">BUILDING WITH CURIOSITY / 2026</div>
          </div>
        </div>
        <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>GENERATIVE AI · AGENTIC SYSTEMS · PYTHON</span></div>
      </section>

      <section className="intro-strip">
        <div className="section-wrap intro-inner"><span className="eyebrow">THE SHORT VERSION</span><p>Curious by nature. <em>Engineer by practice.</em><br/>Focused on making AI useful, understandable and real.</p><span className="intro-index">[ 01 / 05 ]</span></div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-heading"><div><p className="eyebrow">01 — SELECTED WORK</p><h2>Ideas, made<br/><em>tangible.</em></h2></div><p className="section-aside">A selection of things I've built, explored and learned from. Each project is an exercise in turning a technical possibility into a usable experience.</p></div>
        <div className="project-grid">
          {projects.map((p) => <article className="project-card" key={p.number} onClick={() => setActiveProject(p)} tabIndex="0" onKeyDown={e => e.key === "Enter" && setActiveProject(p)}>
            <ProjectVisual project={p}/>
            <div className="project-info"><div><span className="project-type">{p.number} / {p.type}{p.period ? ` · ${p.period}` : ""}</span><h3>{p.name}</h3><p>{p.description}</p><div className="stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div><span className="case-study-link">OPEN ENGINEERING CASE STUDY <ArrowUpRight size={13}/></span></div><button className="round-arrow" aria-label={`View ${p.name}`}><ArrowUpRight size={20}/></button></div>
          </article>)}
        </div>
        <div className="work-note"><span>MORE EXPERIMENTS & ENGINEERING NOTES</span><a href="https://github.com/Lavanyakunche76" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="section-heading"><div><p className="eyebrow">02 — A LITTLE CONTEXT</p><h2>Engineer the<br/><em>details.</em></h2></div><span className="big-index">02</span></div>
        <div className="about-grid"><div className="about-quote"><span className="quote-mark">“</span><p>Good technology should feel thoughtful on the inside — and effortless on the outside.</p><span className="quote-credit">A PRINCIPLE I BRING TO EVERY BUILD</span></div>
          <div className="about-body"><p>I'm Lavanya, a Computer Science graduate from BVC Engineering College (2026), interested in the space where applied AI meets software engineering.</p><p>I've worked on LLM-powered applications, retrieval systems, agent workflows and backend services. I enjoy understanding how a system behaves end-to-end: the data it receives, the decisions it makes, and the experience it gives the person using it.</p><p>My approach is practical: build, test, learn, improve — and be honest about what the system can and cannot do.</p><a className="inline-link" href="mailto:lavanyakunche67@gmail.com">Start a conversation <ArrowUpRight size={15}/></a></div></div>
      </section>

      <section className="expertise" id="expertise"><div className="section-wrap"><div className="section-heading light-heading"><div><p className="eyebrow">03 — WHAT I WORK WITH</p><h2>Curiosity meets<br/><em>capability.</em></h2></div><p className="section-aside">A practical toolkit shaped by building and shipping projects — not just collecting keywords.</p></div>
        <div className="expertise-grid">{expertise.map((e, i) => <div className="expertise-item" key={e.title}><div className="expertise-top"><span>0{i+1}</span><e.icon size={22} strokeWidth={1.3}/></div><h3>{e.title}</h3><p>{e.desc}</p></div>)}</div>
        <div className="toolkit"><span>TOOLS & TECHNOLOGIES</span><p>Python <i/> SQL <i/> FastAPI <i/> LangChain <i/> LangGraph <i/> ChromaDB <i/> FAISS <i/> PostgreSQL <i/> Git <i/> Docker <i/> OpenAI <i/> Gemini <i/> Anthropic</p></div>
      </div></section>

      <section className="experience section-wrap" id="experience"><div className="section-heading"><div><p className="eyebrow">04 — EXPERIENCE & EDUCATION</p><h2>Learning by<br/><em>building.</em></h2></div><p className="section-aside">The foundations behind the work: hands-on engineering, collaboration and a willingness to go deeper.</p></div>
        <div className="timeline">
          <div className="timeline-row"><span className="timeline-date">MAY — JUL 2026</span><div><h3>AI Engineer Intern</h3><p className="timeline-place">SmartBridge Pvt. Ltd. <span>· Hyderabad</span></p><p className="timeline-desc">Engineered Python/FastAPI services for LLM workflows, orchestrated LangChain agents and improved successful API test responses from 90% to 96% while reducing average response time from 1.5s to 1.2s.</p></div><span className="timeline-kind">INTERNSHIP</span></div>
          <div className="timeline-row"><span className="timeline-date">MAY — JUL 2024</span><div><h3>Backend Engineering Intern</h3><p className="timeline-place">Blackbucks Engineers <span>· Tirupati</span></p><p className="timeline-desc">Developed Python REST APIs and backend modules with SQL-backed data access, database queries and Git/GitHub collaboration.</p></div><span className="timeline-kind">INTERNSHIP</span></div>
          <div className="timeline-row"><span className="timeline-date">AUG 2022 — MAY 2026</span><div><h3>B.Tech, Computer Science & Engineering</h3><p className="timeline-place">BVC Engineering College</p><p className="timeline-desc">Building a strong foundation in computer science, software development and applied artificial intelligence.</p></div><span className="timeline-kind">EDUCATION</span></div>
        </div>
        
      </section>

      <section className="credentials section-wrap" id="credentials">
        <div className="section-heading"><div><p className="eyebrow">05 — CREDENTIALS & RECOGNITION</p><h2>Proof behind<br/><em>the practice.</em></h2></div><p className="section-aside">A snapshot of the learning, recognition and outcomes documented in my resume.</p></div>
        <div className="credential-grid">
          <article className="credential-card education-card"><GraduationCap size={22}/><span className="credential-kicker">EDUCATION</span><h3>B.Tech — Computer Science & Engineering</h3><p>BVC Engineering College · Andhra Pradesh</p><strong>8.5 / 10 CGPA</strong><small>AUG 2022 — MAY 2026</small></article>
          <article className="credential-card"><Award size={22}/><span className="credential-kicker">CERTIFICATIONS</span><h3>Continuous learning</h3><ul><li>Generative AI — Infosys Springboard</li><li>Deep Learning — Infosys Springboard</li><li>Natural Language Processing (NLP)</li></ul></article>
          <article className="credential-card recognition-card"><Sparkles size={22}/><span className="credential-kicker">RECOGNITION</span><h3>Selected highlights</h3><ul><li>Best Innovative Solution — APSCHE SmartBridge National Tech Summit 2025</li><li>Technical talk on scalable microservices architecture to 200+ developers</li><li>Top Contributor recognition in team hackathons and code-quality initiatives at Microsoft</li><li>End-to-end mini-project delivery during internship/training</li></ul></article>
        </div>
        <div className="resume-panel"><div><span className="credential-kicker">THE FULL PROFILE</span><h3>Prefer the traditional format?</h3><p>Open or download the original one-page resume.</p></div><div className="resume-actions"><a href="/Lavanya-Kunche-Resume.pdf" target="_blank" rel="noreferrer">Preview PDF <ExternalLink size={15}/></a><a href="/Lavanya-Kunche-Resume.pdf" download>Download resume <Download size={15}/></a></div></div>
      </section>

      <section className="contact" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">06 — THE NEXT CHAPTER</p><h2>Have a good<br/>problem? <em>Let's talk.</em></h2><div className="contact-bottom"><p>I'm interested in thoughtful teams, meaningful engineering challenges and opportunities to build useful AI products.</p><div className="contact-links"><a className="contact-email" href="mailto:lavanyakunche67@gmail.com">lavanyakunche67@gmail.com <ArrowUpRight/></a><a className="contact-email" href="tel:+919392752718">+91 93927 52718 <ArrowUpRight/></a></div></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">LK</span><span>LAVANYA KUNCHE<small>AI ENGINEER</small></span></a><div className="socials"><a href="https://www.linkedin.com/in/lavanya-kunche-033504368" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href="https://github.com/Lavanyakunche76" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href="mailto:lavanyakunche67@gmail.com"><Mail size={16}/> Email</a></div><span className="copyright">DESIGNED WITH INTENTION · © 2026</span></footer>

    {commandOpen && <div className="command-backdrop" onClick={() => setCommandOpen(false)}><div className="command-palette" onClick={e => e.stopPropagation()}><div className="command-search"><CommandIcon size={18}/><input autoFocus value={commandQuery} onChange={e => setCommandQuery(e.target.value)} placeholder="Where would you like to go?"/><kbd>ESC</kbd></div><div className="command-options">{[{id:"home",label:"Home",meta:"Introduction"},{id:"work",label:"Selected projects",meta:"Engineering case studies"},{id:"about",label:"About",meta:"Background & approach"},{id:"expertise",label:"Expertise",meta:"Technical toolkit"},{id:"experience",label:"Experience",meta:"Internships & education"},{id:"credentials",label:"Credentials",meta:"Certifications & recognition"},{id:"contact",label:"Contact",meta:"Start a conversation"}].filter(x => `${x.label} ${x.meta}`.toLowerCase().includes(commandQuery.toLowerCase())).map(x=><button key={x.id} onClick={()=>jumpTo(x.id)}><span>{x.label}</span><small>{x.meta}</small><ArrowUpRight size={15}/></button>)}</div><p>POWERED BY CURIOSITY · NAVIGATE WITH INTENTION</p></div></div>}
    {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)}><div className="project-modal case-study-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close"><X/></button><div className="case-study-hero"><ProjectVisual project={activeProject}/><div className="case-study-title"><span className="project-type">{activeProject.number} / ENGINEERING CASE STUDY{activeProject.period ? ` · ${activeProject.period}` : ""}</span><h2>{activeProject.name}</h2><p>{activeProject.description}</p><div className="stack">{activeProject.stack.map(s => <span key={s}>{s}</span>)}</div></div></div><div className="case-study-content"><section className="case-study-intro"><span className="case-label">01 / THE CHALLENGE</span><p>{activeProject.problem}</p></section><section className="case-study-block"><div className="case-heading"><span className="case-label">02 / SYSTEM FLOW</span><h3>How the pieces connect.</h3></div><div className="architecture-flow">{activeProject.architecture.map((step, i) => <React.Fragment key={step}><div className="architecture-node"><span>0{i+1}</span><b>{step}</b></div>{i < activeProject.architecture.length - 1 && <div className="architecture-connector"><ArrowRight size={15}/></div>}</React.Fragment>)}</div></section>{activeProject.outcomes?.length > 0 && <section className="case-study-block outcome-block"><div className="case-heading"><span className="case-label">03 / MEASURED IMPROVEMENTS</span><h3>Progress, with numbers.</h3></div><div className="outcome-grid">{activeProject.outcomes.map((o,i)=><div className="outcome-item" key={o.label}><span>{o.label}</span><div><s>{o.before}</s><b>{o.after}</b></div><div className="outcome-track"><i style={{"--bar-width": `${68 + i*10}%`}}/></div></div>)}</div><p className="outcome-note">Figures shown are the project metrics stated in my resume.</p></section>}<section className="case-study-block"><div className="case-heading"><span className="case-label">04 / IMPLEMENTATION</span><h3>What went into the build.</h3></div><div className="engineering-list">{activeProject.engineering.map((item, i) => <div key={item}><span>0{i+1}</span><p>{item}</p></div>)}</div></section><section className="case-study-block decision-grid"><div><span className="case-label">05 / ENGINEERING DECISIONS</span><p>{activeProject.decisions}</p></div><div><span className="case-label">06 / WHAT I LEARNED</span><p>{activeProject.learnings}</p></div></section><div className="case-study-footer"><span className="case-label">EXPLORE THE PROJECT</span><div className="modal-links">{activeProject.live && <a href={activeProject.live} target="_blank" rel="noreferrer">View live project <ExternalLink size={15}/></a>}{activeProject.github && <a href={activeProject.github} target="_blank" rel="noreferrer">Source code <Github size={15}/></a>}</div></div></div></div></div>}
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);