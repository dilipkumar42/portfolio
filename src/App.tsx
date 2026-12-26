import { useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Linkedin,
  Mail, Menu, MonitorSmartphone, Layers3, Zap, X, CheckCircle2,
  Send, Globe2, Braces, Wrench
} from "lucide-react";

const EMAIL = "your.email@example.com"; // TODO: replace with your professional email

const projects = [
  {
    number: "01",
    type: "REACT · BUSINESS WEBSITE",
    title: "Business website",
    description: "A clean, responsive marketing website designed to explain services clearly and turn visitors into enquiries.",
    tags: ["React", "TypeScript", "Responsive UI"],
    visual: "website",
    link: "#contact",
  },
  {
    number: "02",
    type: "ANGULAR · ADMIN DASHBOARD",
    title: "Operations dashboard",
    description: "A dashboard concept with reusable interface components, data tables, filters and API-ready application structure.",
    tags: ["Angular", "NgRx", "REST APIs"],
    visual: "dashboard",
    link: "#contact",
  },
  {
    number: "03",
    type: "REACT · E-COMMERCE",
    title: "E-commerce experience",
    description: "A storefront concept featuring product discovery, category filters, cart interactions and a mobile-first layout.",
    tags: ["React", "JavaScript", "CSS"],
    visual: "commerce",
    link: "#contact",
  },
];

const services = [
  { icon: MonitorSmartphone, title: "Website development", text: "Responsive business websites and landing pages that look polished across phones, tablets and desktops." },
  { icon: Layers3, title: "Angular & React apps", text: "Modern frontend applications, reusable components, forms, dashboards and maintainable UI architecture." },
  { icon: Braces, title: "API integration", text: "Connect frontend experiences to REST APIs, handle loading and error states, and structure data flows." },
  { icon: Wrench, title: "Fixes & maintenance", text: "Resolve UI bugs, improve responsiveness, refine existing pages and keep applications dependable." },
];

const skills = ["React", "Angular", "TypeScript", "JavaScript", "HTML & CSS", "NgRx", "REST APIs", "Responsive design", "Git"];

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "dashboard") return (
    <div className="mock mock-dashboard">
      <div className="mock-top"><span /><span /><span /><b>Overview</b></div>
      <div className="dash-layout"><div className="dash-side"><i /><i /><i /><i /></div><div className="dash-main"><div className="dash-title" /><div className="metric-row"><i /><i /><i /></div><div className="chart"><span /><span /><span /><span /><span /><span /><span /></div><div className="table-lines"><i /><i /><i /></div></div></div>
    </div>
  );
  if (kind === "commerce") return (
    <div className="mock mock-commerce">
      <div className="shop-nav"><b>FORM / OBJECT</b><span>SHOP　 ABOUT　 BAG (0)</span></div>
      <div className="shop-hero"><div><small>THE EVERYDAY EDIT</small><strong>Objects for<br/>better living.</strong><i>EXPLORE COLLECTION ↗</i></div><div className="product-shape"><span /></div></div>
      <div className="shop-foot"><span>CURATED ESSENTIALS</span><span>01 — 04</span></div>
    </div>
  );
  return (
    <div className="mock mock-website">
      <div className="web-nav"><b>northstar.</b><span>WORK　 ABOUT　 CONTACT</span></div>
      <div className="web-hero"><small>CREATIVE DIGITAL STUDIO</small><strong>Make your next<br/>move matter.</strong><p>Digital experiences built around your business.</p><i>LET'S TALK ↗</i></div>
      <div className="web-bottom"><span>STRATEGY</span><span>DESIGN</span><span>DEVELOPMENT</span></div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Website development", message: "" });

  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\nProject details:\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">DK</span><span>DILIP KUMAR<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["Work", "#work"], ["Services", "#services"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR FREELANCE PROJECTS</div>
            <h1>Building digital<br/>experiences that<br/><span>matter</span><em>.</em></h1>
            <p className="hero-text">I'm Dilip Kumar, a frontend and web application developer focused on Angular, React and TypeScript. I build responsive websites and practical web applications that help businesses move forward.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17}/></a><a className="text-link" href="#work">Explore my work <ArrowDown size={16}/></a></div>
            <div className="hero-meta"><span><i /> Based in India</span><span>Working with clients worldwide</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract frontend development illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-bar"><span /><span /><span /><small>App.tsx</small></div>
              <div className="code-content">
                <div><b>01</b><span className="code-purple">const</span> <span className="code-blue">buildExperience</span> = () =&gt; {'{'}</div>
                <div><b>02</b>　<span className="code-purple">return</span> (</div>
                <div><b>03</b>　　&lt;<span className="code-green">GreatIdeas</span></div>
                <div><b>04</b>　　　design=<span className="code-yellow">"thoughtful"</span></div>
                <div><b>05</b>　　　quality=<span className="code-yellow">"reliable"</span></div>
                <div><b>06</b>　　/&gt;</div>
                <div><b>07</b>　);</div>
                <div><b>08</b> {'}'}</div>
              </div>
              <div className="window-footer"><span><i /> TypeScript</span><span>UTF-8</span></div>
            </div>
            <div className="float-chip chip-react"><Code2 size={16}/> React</div>
            <div className="float-chip chip-ts">TS&nbsp; TypeScript</div>
            <div className="float-chip chip-angular"><Zap size={15}/> Angular</div>
            <div className="hero-glow" />
          </div>
          <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="trust-strip"><div className="section-wrap trust-inner"><span>TOOLS I WORK WITH</span>{["ANGULAR", "REACT", "TYPESCRIPT", "JAVASCRIPT", "REST APIS"].map(x => <b key={x}>{x}</b>)}</div></section>

        <section className="section section-wrap" id="work">
          <div className="section-heading"><div><div className="eyebrow">SELECTED WORK</div><h2>Things I've <span>built.</span></h2></div><p>A few examples of the interfaces and experiences I can create. Demo concepts are clearly identified and can be tailored to your needs.</p></div>
          <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}>
            <a href={project.link} className={`project-image ${project.visual}`} aria-label={`Discuss a project like ${project.title}`}><ProjectVisual kind={project.visual}/><span className="project-arrow"><ArrowUpRight /></span></a>
            <div className="project-info"><div className="project-kicker"><span>{project.number}</span>{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </article>)}</div>
        </section>

        <section className="section services-section" id="services"><div className="section-wrap">
          <div className="section-heading"><div><div className="eyebrow">WHAT I CAN DO</div><h2>Useful work.<br/><span>Thoughtfully built.</span></h2></div><p>From a first website to improvements on an existing product, I can help you get the details right and ship with confidence.</p></div>
          <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><div className="service-top"><span>0{index + 1}</span><service.icon size={22}/></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">Discuss your project <ArrowUpRight size={15}/></a></article>)}</div>
        </div></section>

        <section className="section section-wrap about-section" id="about">
          <div className="about-left"><div className="eyebrow">A LITTLE ABOUT ME</div><h2>Good code.<br/><span>Clear communication.</span><br/>No drama.</h2><p>I'm a frontend developer with experience building enterprise web interfaces and reusable UI components. I enjoy turning complex requirements into simple, accessible and responsive experiences.</p><p>My approach is straightforward: understand the problem, agree on the scope, communicate clearly and deliver work you can maintain.</p><a href="#contact" className="text-link">Have a project in mind? <ArrowUpRight size={16}/></a></div>
          <div className="about-right"><div className="skill-panel"><div className="panel-label">MY TOOLKIT <span>01 — 09</span></div><div className="skill-list">{skills.map(skill => <span key={skill}>{skill}<CheckCircle2 size={14}/></span>)}</div></div><div className="about-note"><Globe2 size={20}/><div><b>Remote-ready collaboration</b><p>Based in India · Open to projects worldwide</p></div></div></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-grid">
          <div className="contact-copy"><div className="eyebrow">HAVE A PROJECT?</div><h2>Let's make<br/>something <span>work.</span></h2><p>Tell me a little about what you're building. I'll get back to you to discuss the scope, timeline and next steps.</p><a className="contact-email" href={`mailto:${EMAIL}`}><Mail size={18}/>{EMAIL}<ArrowUpRight size={16}/></a><div className="social-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>01 / PROJECT ENQUIRY</span><Send size={18}/></div>
            <label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Jane Smith"/></label>
            <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="jane@company.com"/></label>
            <label>What do you need?<select value={form.service} onChange={e => setForm({...form, service:e.target.value})}><option>Website development</option><option>Angular application</option><option>React application</option><option>API integration</option><option>Bug fixing & maintenance</option><option>Something else</option></select></label>
            <label>Tell me about your project<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="A short overview, goals, timeline and any links..."/></label>
            <button className="button button-primary submit-button" type="submit">Send project enquiry <ArrowUpRight size={17}/></button>
            {sent && <p className="form-note">Your email app should open with the enquiry prepared. If it doesn't, email me directly at {EMAIL}.</p>}
            <p className="form-privacy">This form opens your email application. Your details are not stored on this website.</p>
          </form>
        </div></section>
      </main>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">DK</span><span>DILIP KUMAR<span className="brand-dot">.</span></span></a><span>Building Digital Experiences That Matter.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} · All rights reserved</span></div></footer>
    </>
  );
}