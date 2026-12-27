import { ArrowUpRight, Mail, Linkedin, MapPin, Download, Menu, X, BriefcaseBusiness, Users, Target, Workflow, ShieldCheck, Sparkles, ChevronRight, Github } from "lucide-react";
import { useState } from "react";

const profile = {
  name: "Supriya Gupta",
  headline: "Technical Program Manager",
  location: "Hyderabad, Telangana, India",
  email: "supriya.gupta02@gmail.com",
  linkedin: "https://www.linkedin.com/in/supriya-gupta-aa814a68",
  github: "https://github.com/supriyagupta02",
};

const strengths = [
  ["Program & Project Delivery", "End-to-end planning, execution, roadmap alignment, release management and delivery governance.", BriefcaseBusiness],
  ["Engineering Leadership", "Leading distributed engineering and QA teams, mentoring people and building accountable teams.", Users],
  ["Agile & Execution", "Agile, Scrum, Waterfall and Hybrid delivery; sprint planning, backlog health and continuous improvement.", Workflow],
  ["Risk & Stakeholders", "Dependency management, risk mitigation, executive communication and transparent reporting.", ShieldCheck],
];

const experience = [
  {
    role: "Manager, Software Development",
    company: "Thomson Reuters",
    period: "Feb 2025 – Aug 2026",
    points: [
      "Led end-to-end software delivery across distributed engineering and QA teams of 20+ professionals.",
      "Drove quarterly roadmap and capacity planning, aligning engineering priorities, resources and delivery milestones.",
      "Managed cross-functional dependencies, delivery risks, stakeholder alignment and release readiness.",
      "Introduced AI-assisted engineering practices using GitHub Copilot and Claude to support productivity and code review.",
      "Established structured project tracking and weekly stakeholder reporting, improving transparency and goal alignment."
    ]
  },
  {
    role: "Project Manager",
    company: "Evoke Technologies",
    period: "Sep 2021 – Jan 2025",
    points: [
      "Managed multiple software development initiatives and cross-functional teams across development, QA and delivery.",
      "Supported project proposals, SOWs, requirements gathering, estimation, planning and resource coordination.",
      "Tracked project status, risks and actions, providing regular stakeholder updates and delivery visibility.",
      "Worked with teams to improve quality practices, resolve delivery issues and maintain project commitments."
    ]
  },
  {
    role: "Technical Lead",
    company: "Mindtree",
    period: "Mar 2016 – Sep 2021",
    points: [
      "Provided technical leadership and guidance to engineering teams, promoting coding standards and quality-focused development.",
      "Integrated applications using Azure services including Azure Service Bus, Azure Functions and Cosmos DB.",
      "Mentored engineers and interns, supported technical impact analysis and collaborated across teams to resolve delivery challenges."
    ]
  },
  {
    role: "Earlier Software Engineering Roles",
    company: "Polaris Financial Technology · Genpact · Idea Farm Technology · JV Software Consultants · Minerva Technologies",
    period: "Sep 2007 – Mar 2016",
    points: [
      "Built a strong foundation in software development, analysis, design, testing and application support.",
      "Worked with C#, .NET, WPF, ASP.NET, SQL Server and related Microsoft technologies."
    ]
  }
];

const projects = [
  {
    title: "Cricket Performance Tracker",
    type: "Product thinking · Analytics · AI-enabled roadmap",
    description: "A practice-performance tracking concept covering batting, bowling, fielding and fitness, with session insights and improvement recommendations.",
    tags: ["Python", "Streamlit", "Supabase", "Analytics"]
  },
  {
    title: "AI System Health Monitor",
    type: "AI prototype · Observability",
    description: "A Windows system health monitoring prototype exploring CPU, memory and disk metrics, history, conversational insights and PDF reporting.",
    tags: ["Python", "Streamlit", "Groq", "Reporting"]
  },
  {
    title: "Personal Portfolio",
    type: "Static web application · GitHub Pages",
    description: "A lightweight, serverless portfolio designed to make professional experience, leadership strengths and selected projects accessible to recruiters.",
    tags: ["React", "Vite", "GitHub Pages"]
  }
];

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Experience", "#experience"], ["Capabilities", "#capabilities"], ["Projects", "#projects"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">SG</span><span>Supriya Gupta</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot"/> Open to relevant opportunities</div>
            <p className="eyebrow">PROGRAM DELIVERY · ENGINEERING LEADERSHIP · AI</p>
            <h1>Turning complex technology initiatives into <em>successful delivery.</em></h1>
            <p className="hero-summary">I’m {profile.name}, a technology and delivery leader with 17+ years of IT experience, including 6+ years in project and delivery management. I bring people, product and engineering teams together to deliver meaningful business outcomes.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">Explore my experience <ArrowUpRight size={17}/></a>
              <a className="button button-secondary" href="#contact">Get in touch <Mail size={17}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/>{profile.location}</span><span><BriefcaseBusiness size={15}/>PMP · Certified Scrum Master</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
            <div className="visual-card">
              <span className="visual-label">MY APPROACH</span>
              <div className="visual-icon"><Target size={30}/></div>
              <h3>Clarity.<br/>Ownership.<br/><span>Outcomes.</span></h3>
              <p>Align the vision. Enable the team. Deliver with confidence.</p>
              <div className="visual-footer"><span>17+ years in technology</span><span className="visual-arrow"><ArrowUpRight size={18}/></span></div>
            </div>
            <div className="floating-chip chip-top"><Users size={16}/> People-first leadership</div>
            <div className="floating-chip chip-bottom"><Sparkles size={16}/> AI-enabled delivery</div>
          </div>
        </section>

        <section className="metrics-band">
          <div><strong>17+</strong><span>Years in IT</span></div>
          <div><strong>6+</strong><span>Years in project & delivery management</span></div>
          <div><strong>20+</strong><span>Engineering professionals led</span></div>
          <div><strong>Global</strong><span>Distributed team experience</span></div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Connecting technology, people and outcomes." description="My career has grown from software engineering into technical leadership and project delivery. That blend helps me bridge business priorities and engineering execution."/>
          <div className="about-grid">
            <div className="about-note"><span className="quote-mark">“</span><p>I believe great delivery comes from clear priorities, empowered teams, open communication and consistent follow-through.</p><span className="note-caption">LEADERSHIP PHILOSOPHY</span></div>
            <div className="about-details">
              <p>Across enterprise software environments, I have worked with cross-functional and globally distributed teams across domains including tax, banking, finance, manufacturing and automobiles.</p>
              <p>My focus areas include end-to-end delivery, roadmap and capacity planning, stakeholder engagement, risk management, Agile execution and continuous improvement. I also explore practical ways to apply AI to engineering productivity and delivery insights.</p>
              <div className="credential-row"><span>PMP</span><span>Certified Scrum Master</span><span>Advanced Certification in Agentic AI Engineering</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionTitle eyebrow="CAREER JOURNEY" title="Experience built across technology and delivery." description="A progression from hands-on software development to leading teams, programs and enterprise delivery."/>
          <div className="timeline">
            {experience.map((job, i) => <article className="timeline-item" key={job.role}>
              <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div>
              <div className="timeline-content">
                <div className="job-heading"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </section>

        <section className="capabilities-section" id="capabilities">
          <div className="section-wrap section-block">
            <SectionTitle eyebrow="WHAT I BRING" title="Leadership with a strong technical foundation." description="A practical mix of delivery discipline, engineering understanding and people leadership."/>
            <div className="capability-grid">
              {strengths.map(([title, desc, Icon], i) => <article className="capability-card" key={title}><div className="cap-icon"><Icon size={22}/></div><span className="card-index">0{i + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}
            </div>
            <div className="toolkit"><span className="eyebrow">TOOLS & TECHNOLOGIES</span><div className="tag-list">{["Azure DevOps","Excel reporting","Agile / Scrum","Waterfall / Hybrid","C# / .NET","SQL Server","Azure","GitHub Copilot","Claude","Python","React"].map(t => <span key={t}>{t}</span>)}</div></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Curiosity beyond the day job." description="A few learning and portfolio initiatives that demonstrate product thinking, technical curiosity and continuous learning."/>
          <div className="project-grid">
            {projects.map((project, i) => <article className="project-card" key={project.title}>
              <div className="project-top"><span>0{i + 1} / PERSONAL INITIATIVE</span><ArrowUpRight size={18}/></div>
              <p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
              <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>)}
          </div>
          <p className="project-footnote">Project descriptions are summaries of personal learning and portfolio work. More implementation details can be shared during discussion.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div><span className="eyebrow">LET'S START A CONVERSATION</span><h2>Have a delivery challenge<br/>or an opportunity in mind?</h2><p>I’d be happy to connect and discuss how my experience could contribute to your team.</p></div>
            <div className="contact-actions">
              <a className="button button-light" href={`mailto:${profile.email}`}><Mail size={17}/> Email me <ArrowUpRight size={16}/></a>
              <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a>
              <a className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a>
              <span className="email-text">{profile.email}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SG</span><span>Supriya Gupta</span></a><span>© {new Date().getFullYear()} Supriya Gupta. Built with purpose.</span><a href="#home" className="back-top">Back to top <ChevronRight size={15}/></a></footer>
    </div>
  );
}