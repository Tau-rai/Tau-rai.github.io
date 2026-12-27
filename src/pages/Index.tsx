import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Cloud,
  Code2, Database, Github, Globe2, Layers3, Linkedin, Mail, Menu,
  MessageCircle, Network, Play, ShieldCheck, Sparkles, Workflow, X,
  Zap, CreditCard, Server, Smartphone, Bot,
} from "lucide-react";
import { contact, projects, skills, skillCategories } from "@/data/profile";

const journey = [
  { n: "01", title: "Understand the problem", text: "Start with the people, constraints and broken workflow — not the framework. The best solution is the one that makes a real task easier.", icon: MessageCircle },
  { n: "02", title: "Design the system", text: "Map the experience, data, integrations and failure paths. Make the architecture understandable before making it complicated.", icon: Network },
  { n: "03", title: "Build the connections", text: "Bring APIs, interfaces, databases, payments, messaging and AI together into one dependable product.", icon: Workflow },
  { n: "04", title: "Ship and improve", text: "Deploy securely, observe how it behaves, learn from real usage and keep improving the experience.", icon: Zap },
];

const architecture = [
  { id: "experience", name: "Experience", tech: "React · Vue · Angular", detail: "Interfaces that make complex workflows feel clear on desktop and mobile.", icon: Smartphone },
  { id: "api", name: "Application layer", tech: "Go · Node.js · Python", detail: "Business rules, authentication, validation and APIs that coordinate the product.", icon: Code2 },
  { id: "data", name: "Data layer", tech: "PostgreSQL · MySQL · Redis", detail: "Reliable persistence, fast lookups and data models designed around the domain.", icon: Database },
  { id: "integrations", name: "Integrations", tech: "Payments · Webhooks · OAuth · AI", detail: "External services connected through secure, observable integration points.", icon: Workflow },
  { id: "cloud", name: "Cloud & delivery", tech: "AWS · GCP · Docker · CI/CD", detail: "Infrastructure, deployment pipelines, monitoring and operational resilience.", icon: Cloud },
];

const paymentSteps = [
  { title: "Customer checks out", detail: "The customer selects an event and starts a checkout for the chosen ticket.", code: "POST /checkout", state: "Checkout created" },
  { title: "Payment provider responds", detail: "The application hands off to the payment provider. The result may be immediate, delayed or unsuccessful.", code: "provider.createPayment()", state: "Payment pending" },
  { title: "Webhook arrives", detail: "A signed provider notification reaches the backend. The handler verifies the source and safely handles retries.", code: "POST /webhooks/payment", state: "Webhook verified" },
  { title: "Payment is reconciled", detail: "The backend checks the authoritative payment status and updates the order exactly once.", code: "payment.status === 'paid'", state: "Payment confirmed" },
  { title: "Ticket is issued", detail: "Only after confirmation does the system issue the ticket and notify the customer.", code: "issueTicket(order)", state: "Ticket issued" },
];

const Index = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [activeLayer, setActiveLayer] = useState("api");
  const [paymentStep, setPaymentStep] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [skillFilter, setSkillFilter] = useState<string>("Backend");
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("story-visible");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".story-reveal").forEach((el) => reveal.observe(el));
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--story-progress", max > 0 ? String(window.scrollY / max) : "0");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { reveal.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const selectedLayer = architecture.find((item) => item.id === activeLayer) ?? architecture[1];
  const LayerIcon = selectedLayer.icon;
  const visibleSkills = skills.filter((skill) => skill.category === skillFilter);

  return (
    <div className="story-site">
      <div className="story-progress" aria-hidden="true" />
      <a className="story-skip" href="#main">Skip to content</a>
      <header className="story-nav">
        <a className="story-brand" href="#home" aria-label="Taurai Masaire home"><span>TM</span><b>TAURAI MASAIRE</b></a>
        <nav className={mobileMenu ? "story-links is-open" : "story-links"} aria-label="Main navigation">
          {[["Story", "#story"], ["Work", "#work"], ["Engineering", "#engineering"], ["About", "#about"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMobileMenu(false)}>{label}</a>)}
        </nav>
        <div className="story-nav-actions">
          <a className="story-nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="story-menu" onClick={() => setMobileMenu(!mobileMenu)} aria-label={mobileMenu ? "Close menu" : "Open menu"}>{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="main">
        <section className="story-hero" id="home">
          <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
          <div className="story-container hero-layout">
            <div className="hero-copy">
              <p className="story-kicker"><span className="live-dot" /> FULL STACK SOFTWARE ENGINEER <i>·</i> JOHANNESBURG, ZA</p>
              <h1>I build software<br />that <span>moves things</span><br />forward.</h1>
              <p className="hero-description">I turn real-world problems into thoughtful digital products — connecting people, systems and ideas through software engineering.</p>
              <div className="hero-actions">
                <a className="story-button primary" href="#work">Explore the work <ArrowUpRight size={17} /></a>
                <a className="story-button secondary" href="#story">See how I think <ArrowDown size={16} /></a>
              </div>
              <div className="hero-footnote"><span>01 / 04</span><span>PROBLEM SOLVING, ENGINEERED</span></div>
            </div>
            <div className="hero-visual" aria-label="Illustration of connected software systems">
              <div className="visual-grid" />
              <div className="visual-label label-top">SYSTEMS IN MOTION <span>● LIVE CONCEPT</span></div>
              <div className="visual-core"><div className="core-ring ring-a" /><div className="core-ring ring-b" /><div className="core-center"><Layers3 size={34} /><b>IDEA</b></div></div>
              <div className="visual-node node-one"><Code2 /><span>APPLICATIONS</span></div>
              <div className="visual-node node-two"><Database /><span>DATA</span></div>
              <div className="visual-node node-three"><Cloud /><span>CLOUD</span></div>
              <div className="visual-node node-four"><Bot /><span>INTELLIGENCE</span></div>
              <div className="visual-line line-one" /><div className="visual-line line-two" /><div className="visual-line line-three" /><div className="visual-line line-four" />
              <div className="visual-label label-bottom"><span>DESIGN</span><span>BUILD</span><span>CONNECT</span><span>DELIVER</span></div>
            </div>
          </div>
          <a className="hero-scroll" href="#story"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="story-intro" id="story">
          <div className="story-container intro-grid story-reveal">
            <p className="story-kicker">THE WAY I SEE ENGINEERING <span>— 01</span></p>
            <div><h2>Technology is only impressive when it <em>makes a difference.</em></h2><p className="intro-copy">A good product is more than code. It understands a person’s need, removes friction from a process and keeps working when the real world gets messy.</p></div>
          </div>
        </section>

        <section className="journey-section">
          <div className="story-container">
            <div className="section-heading story-reveal"><p className="story-kicker">FROM PROBLEM TO PRODUCT <span>— 02</span></p><h2>How an idea becomes<br /><em>something useful.</em></h2><p>My process connects product thinking with practical engineering — from the first question to production.</p></div>
            <div className="journey-list">
              {journey.map((step, index) => { const Icon = step.icon; return <article className="journey-card story-reveal" key={step.n}><div className="journey-number">{step.n}</div><div className="journey-icon"><Icon size={23} /></div><div className="journey-content"><h3>{step.title}</h3><p>{step.text}</p></div><div className="journey-index">0{index + 1}<span> / 04</span></div></article>; })}
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="story-container">
            <div className="section-heading story-reveal"><p className="story-kicker">SELECTED WORK <span>— 03</span></p><h2>Real problems.<br /><em>Useful software.</em></h2><p>A selection of products and digital experiences I've helped design, build or deliver. Choose a project to explore its story.</p></div>
            <div className="project-explorer story-reveal">
              <div className="project-tabs" role="tablist" aria-label="Select a project">
                {projects.map((project, index) => <button key={project.slug} className={activeProject === index ? "project-tab active" : "project-tab"} onClick={() => setActiveProject(index)} role="tab" aria-selected={activeProject === index}><span>0{index + 1}</span>{project.name}<ArrowUpRight size={15} /></button>)}
              </div>
              {projects.map((project, index) => activeProject === index && <article className="project-detail" key={project.slug} role="tabpanel">
                <div className="project-image-wrap"><img src={project.image} alt={project.name + " product preview"} /><div className="image-caption"><span>PROJECT / 0{index + 1}</span><span>{project.region}</span></div></div>
                <div className="project-story">
                  <p className="story-kicker">{project.category}</p><h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
                  <div className="project-outcome"><b>WHAT IT ENABLES</b><div>{project.highlights.map((item) => <span key={item}><Check size={13} />{item}</span>)}</div></div>
                  <div className="project-tech"><b>ENGINEERING TOOLKIT</b><p>{project.stack.join(" · ")}</p></div>
                  <a className="story-button primary" href={project.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a>
                </div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="engineering-section" id="engineering">
          <div className="story-container">
            <div className="section-heading story-reveal"><p className="story-kicker">UNDER THE HOOD <span>— 04</span></p><h2>Every product is a<br /><em>system of connections.</em></h2><p>Explore the layers that come together to turn an idea into a dependable digital service.</p></div>
            <div className="architecture-explorer story-reveal">
              <div className="architecture-map">
                <div className="arch-map-label">A TYPICAL PRODUCT ARCHITECTURE</div>
                <div className="arch-flow">
                  {architecture.map((layer, index) => { const Icon = layer.icon; return <div className="arch-step-wrap" key={layer.id}><button className={activeLayer === layer.id ? "arch-step selected" : "arch-step"} onClick={() => setActiveLayer(layer.id)} aria-pressed={activeLayer === layer.id}><Icon size={20} /><span>{layer.name}</span><small>{layer.tech}</small></button>{index < architecture.length - 1 && <div className="arch-connector"><span /></div>}</div>; })}
                </div>
                <div className="arch-map-foot"><span><i /> SELECT A LAYER TO EXPLORE</span><span>CONCEPTUAL SYSTEM VIEW</span></div>
              </div>
              <div className="architecture-detail" aria-live="polite"><div className="detail-icon"><LayerIcon size={25} /></div><p className="story-kicker">SYSTEM COMPONENT / {String(architecture.findIndex((x) => x.id === activeLayer) + 1).padStart(2, "0")}</p><h3>{selectedLayer.name}</h3><b>{selectedLayer.tech}</b><p>{selectedLayer.detail}</p><div className="detail-note"><ShieldCheck size={17} /><span>Security, reliability and maintainability are considerations across every layer.</span></div></div>
            </div>
          </div>
        </section>

        <section className="payment-section">
          <div className="story-container">
            <div className="section-heading story-reveal"><p className="story-kicker">A REAL ENGINEERING CHALLENGE <span>— 05</span></p><h2>A payment isn't complete<br />until the system <em>knows it is.</em></h2><p>Explore a simplified ticket checkout lifecycle. The important work often happens after the customer clicks Pay.</p></div>
            <div className="payment-demo story-reveal">
              <div className="payment-demo-head"><div><span className="demo-live" /> INTERACTIVE FLOW</div><span>SIMULATED · NO REAL PAYMENT</span></div>
              <div className="payment-progress">{paymentSteps.map((step, index) => <button key={step.title} className={paymentStep === index ? "payment-dot current" : paymentStep > index ? "payment-dot done" : "payment-dot"} onClick={() => setPaymentStep(index)} aria-label={"Show step " + (index + 1) + ": " + step.title}><span>{paymentStep > index ? <Check size={13} /> : index + 1}</span><i /></button>)}</div>
              <div className="payment-content"><div className="payment-illustration"><div className="payment-icon"><CreditCard size={34} /></div><div className="payment-orbit orbit-one" /><div className="payment-orbit orbit-two" /><span>CHECKOUT FLOW / 0{paymentStep + 1}</span></div><div className="payment-explain"><p className="story-kicker">STEP 0{paymentStep + 1} / 05</p><h3>{paymentSteps[paymentStep].title}</h3><p>{paymentSteps[paymentStep].detail}</p><code>{paymentSteps[paymentStep].code}</code><div className="payment-state"><span>EXPECTED STATE</span><b><Check size={14} />{paymentSteps[paymentStep].state}</b></div><div className="payment-controls"><button className="story-button secondary" onClick={() => setPaymentStep(Math.max(0, paymentStep - 1))} disabled={paymentStep === 0}>Previous</button><button className="story-button primary" onClick={() => setPaymentStep(paymentStep === paymentSteps.length - 1 ? 0 : paymentStep + 1)}>{paymentStep === paymentSteps.length - 1 ? "Replay flow" : "Next step"} <ArrowRight size={16} /></button></div></div></div>
              <p className="payment-footnote">In production, webhook signatures, idempotency, retries and reconciliation protect this flow from duplicate or delayed events.</p>
            </div>
          </div>
        </section>

        <section className="skills-section" id="about">
          <div className="story-container skills-grid">
            <div className="skills-intro story-reveal"><p className="story-kicker">TOOLS ARE THE MEANS <span>— 06</span></p><h2>Curious by nature.<br /><em>Practical by design.</em></h2><p>I work across the stack, with a strong focus on backend engineering, cloud infrastructure and integrating intelligent capabilities into useful products.</p><a className="text-link" href={contact.resume}>View résumé <ArrowUpRight size={15} /></a></div>
            <div className="skills-panel story-reveal"><div className="skills-panel-top"><span>ENGINEERING TOOLKIT</span><span>EXPLORE BY DISCIPLINE ↘</span></div><div className="skill-filters">{skillCategories.map((category) => <button key={category} className={skillFilter === category ? "skill-filter active" : "skill-filter"} onClick={() => setSkillFilter(category)}>{category}</button>)}</div><div className="skill-list" aria-live="polite">{visibleSkills.map((skill, index) => <span key={skill.name} style={{ animationDelay: index * 35 + "ms" }}>{skill.name}</span>)}</div><div className="skills-panel-bottom"><Sparkles size={15} /> Always learning, always building.</div></div>
          </div>
        </section>

        <section className="about-strip">
          <div className="story-container about-strip-inner story-reveal"><div><p className="story-kicker">THE ENGINEER BEHIND THE SYSTEMS</p><h2>Thoughtful engineering.<br /><em>Human outcomes.</em></h2></div><div className="about-facts"><p>Based in <b>Johannesburg, South Africa</b></p><p>Working across <b>backend, frontend & cloud</b></p><p>Focused on <b>secure, scalable products</b></p><p>Interested in <b>AI that solves real problems</b></p></div></div>
        </section>

        <section className="story-contact" id="contact"><div className="story-container contact-inner story-reveal"><p className="story-kicker"><span className="live-dot" /> OPEN TO GOOD PROBLEMS & COLLABORATION</p><h2>Have a problem<br />worth <em>solving?</em></h2><p>Let's turn a thoughtful idea into something useful.</p><a className="story-button primary contact-button" href={"mailto:" + contact.email}>Start a conversation <ArrowUpRight size={18} /></a><div className="contact-socials"><a href={contact.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href={"mailto:" + contact.email}><Mail size={17} /> Email</a></div></div></section>
      </main>
      <footer className="story-footer"><div className="story-container"><a className="story-brand" href="#home"><span>TM</span><b>TAURAI MASAIRE</b></a><p>Designed with intent. Built with curiosity.</p><span>© {year} Taurai Masaire</span></div></footer>
    </div>
  );
};

export default Index;
