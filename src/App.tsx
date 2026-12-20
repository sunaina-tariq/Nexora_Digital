import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';

type Service = {
  number: string;
  title: string;
  description: string;
  accent: string;
};

type Project = {
  name: string;
  category: string;
  description: string;
  className: string;
  detail: string;
};

const services: Service[] = [
  {
    number: '01',
    title: 'Brand Identity Design',
    description: 'Distinctive identities built to give ambitious businesses a memorable point of view.',
    accent: 'identity',
  },
  {
    number: '02',
    title: 'Logo & Visual Design',
    description: 'Considered marks, visual systems, and art direction that make every touchpoint feel intentional.',
    accent: 'visual',
  },
  {
    number: '03',
    title: 'Social Media Creative',
    description: 'Editorial content systems that turn everyday brand moments into reasons to stop and look.',
    accent: 'social',
  },
  {
    number: '04',
    title: 'Brand Strategy',
    description: 'Clarity before aesthetics: positioning, voice, and direction that align your team and audience.',
    accent: 'strategy',
  },
  {
    number: '05',
    title: 'Marketing Design',
    description: 'Campaign worlds and conversion-minded creative that carry your story further, beautifully.',
    accent: 'marketing',
  },
  {
    number: '06',
    title: 'Digital Creative Solutions',
    description: 'Digital experiences with the polish of a luxury publication and the purpose of a clear business tool.',
    accent: 'digital',
  },
];

const projects: Project[] = [
  {
    name: 'VELORA',
    category: 'Luxury Fashion Identity',
    description: 'A quiet, confident fashion house built around movement, tactility, and the space between seasons.',
    className: 'velora',
    detail: 'Identity / Art Direction',
  },
  {
    name: 'AUREN',
    category: 'Premium Skincare Branding',
    description: 'A luminous skincare world where clinical precision meets the intimacy of a daily ritual.',
    className: 'auren',
    detail: 'Strategy / Packaging',
  },
  {
    name: 'MONTRA',
    category: 'Modern Technology Brand',
    description: 'A new signal for human-centered technology: direct, warm, and made for the next horizon.',
    className: 'montra',
    detail: 'Identity / Digital',
  },
];

const processSteps = [
  ['01', 'Discover', 'We listen closely, ask better questions, and find the truth worth building around.'],
  ['02', 'Strategize', 'We turn insight into a clear creative direction with the power to guide every decision.'],
  ['03', 'Design', 'We explore, refine, and craft a visual language that makes your ambition tangible.'],
  ['04', 'Deliver', 'We prepare a complete, confident system your team can carry into the world.'],
];

const values = [
  'Strategic creativity',
  'Attention to detail',
  'Modern design thinking',
  'Client-focused collaboration',
  'International perspective',
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailLink, setEmailLink] = useState('mailto:hello@nexoradigital.studio');

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry: IntersectionObserverEntry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element: HTMLElement) => {
      revealObserver.observe(element);
    });

    return () => revealObserver.disconnect();
  }, []);

  const closeMenu = (): void => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const business = String(formData.get('business') ?? '');
    const service = String(formData.get('service') ?? '');
    const description = String(formData.get('description') ?? '');
    const budget = String(formData.get('budget') ?? '');
    const subject = encodeURIComponent(`New NEXORA project enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nService: ${service}\nBudget: ${budget}\n\nProject description:\n${description}`);
    setEmailLink(`mailto:hello@nexoradigital.studio?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${menuOpen ? 'menu-is-open' : ''}`}>
        <a className="brand-lockup" href="#top" onClick={closeMenu} aria-label="NEXORA Digital home">
          <span className="brand-wordmark">NEXORA</span>
          <span className="brand-submark">Digital</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Start a Project <ArrowUpRight size={15} strokeWidth={1.5} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen: boolean) => !isOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="mobile-nav" aria-hidden={!menuOpen}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="mobile-nav-cta" href="#contact" onClick={closeMenu}>Start a Project <ArrowUpRight size={16} /></a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> Independent creative studio <span className="eyebrow-year">Est. 2024</span></p>
            <h1>Make your brand<br /><em>impossible</em> to ignore.</h1>
            <p className="hero-intro">We transform ambitious ideas into distinctive brand identities and unforgettable digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore our work <ArrowUpRight size={16} /></a>
              <a className="button button-quiet" href="#contact">Start a project <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Celestial rose identity artwork" role="img" data-reveal>
            <img src="/Nexora_Digital__Celestial_Rose_Identity.png" alt="Celestial rose and NEXORA identity artwork" />
            <div className="hero-art-wash" />
            <span className="art-caption">The art of being remembered <i>↗</i></span>
          </div>
          <div className="hero-footer-note"><span>Scroll to explore</span><ArrowDown size={16} /></div>
        </section>

        <section className="marquee-band" aria-label="NEXORA capabilities">
          <div className="marquee-track"><span>IDENTITY</span><i>✦</i><span>STRATEGY</span><i>✦</i><span>DIGITAL</span><i>✦</i><span>IDENTITY</span><i>✦</i><span>STRATEGY</span><i>✦</i><span>DIGITAL</span><i>✦</i></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> What we do</p>
            <h2>Build a world<br /><em>worth entering.</em></h2>
            <p className="section-intro">From the first spark to the final detail, we create the clarity and character your next chapter deserves.</p>
          </div>
          <div className="services-grid">
            {services.map((service: Service) => (
              <article className="service-item" key={service.number} data-reveal>
                <div className={`service-symbol ${service.accent}`}><Sparkles size={22} strokeWidth={1} /></div>
                <div className="service-number">{service.number}</div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <ArrowUpRight className="service-arrow" size={18} strokeWidth={1.5} />
              </article>
            ))}
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="work-heading" data-reveal>
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Selected concepts</p>
              <h2>Ideas with<br /><em>a pulse.</em></h2>
            </div>
            <p className="section-intro">A glimpse into the kind of considered, characterful worlds we love to create. <span>All projects shown are creative concepts.</span></p>
          </div>
          <div className="projects-list">
            {projects.map((project: Project, index: number) => (
              <article className={`project-card ${project.className}`} key={project.name} data-reveal>
                <div className="project-visual">
                  <span className="project-index">0{index + 1} / 03</span>
                  <span className="concept-label">Concept project</span>
                  <div className="project-composition">
                    {project.className === 'velora' && <><span className="velora-circle" /><span className="velora-word">V</span><span className="velora-caption">FORM / FUNCTION</span></>}
                    {project.className === 'auren' && <><span className="auren-sun" /><span className="auren-word">AUREN</span><span className="auren-bottle" /></>}
                    {project.className === 'montra' && <><span className="montra-grid" /><span className="montra-word">MONTRA</span><span className="montra-orbit" /></>}
                  </div>
                  <span className="visual-arrow"><ArrowUpRight size={18} /></span>
                </div>
                <div className="project-info">
                  <div><p>{project.detail}</p><h3>{project.name}</h3></div>
                  <div><h4>{project.category}</h4><p>{project.description}</p></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-aside" data-reveal><span>Our point of view</span><span className="vertical-mark">N / D</span></div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> About NEXORA</p>
            <h2>Creativity with purpose.<br /><em>Design with direction.</em></h2>
            <div className="about-body">
              <p>NEXORA is an independent branding and creative design studio for people building what comes next. We believe the strongest brands are not just seen — they are felt, remembered, and chosen.</p>
              <p>Our work sits where strategy meets instinct. We bring the rigor of a global agency and the care of a close creative partnership to every brief, wherever in the world it begins.</p>
            </div>
            <a className="text-link" href="#contact">Work with us <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-mark" data-reveal><span>NX</span><small>MAKE IT<br />MEMORABLE</small></div>
        </section>

        <section className="section process-section">
          <div className="process-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> How we work</p>
            <h2>From first thought<br /><em>to lasting mark.</em></h2>
          </div>
          <div className="process-grid">
            {processSteps.map(([number, title, description]: string[]) => (
              <article className="process-step" key={number} data-reveal>
                <div className="process-top"><span>{number}</span><ChevronRight size={17} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="values-section">
          <div className="values-inner">
            <p className="eyebrow"><span className="eyebrow-line" /> Why NEXORA</p>
            <h2>A sharper point<br /><em>of view.</em></h2>
            <div className="values-list">
              {values.map((value: string, index: number) => <div className="value-row" key={value}><span>0{index + 1}</span><strong>{value}</strong><Check size={16} /></div>)}
            </div>
          </div>
          <div className="values-orbit" aria-hidden="true"><div /><div /><span>NX</span></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-head" data-reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> Start a conversation</p>
            <h2>Have an idea?<br /><em>Let's make it real.</em></h2>
            <p>Tell us a little about what you are building. We will come back with thoughtful questions and a clear next step.</p>
          </div>
          <div className="contact-form-wrap" data-reveal>
            {submitted ? (
              <div className="form-success">
                <span className="success-icon"><Check size={22} /></span>
                <p className="eyebrow"><span className="eyebrow-line" /> Message prepared</p>
                <h3>We are ready when you are.</h3>
                <p>Your enquiry is ready to send by email. Use the link below to open your mail app and complete the conversation.</p>
                <a className="button button-primary" href={emailLink}>Open email <ArrowUpRight size={16} /></a>
                <button className="text-link reset-form" type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button>
              </div>
            ) : (
              <form className="project-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <label><span>Full name</span><input type="text" name="name" placeholder="Your name" required /></label>
                  <label><span>Business email</span><input type="email" name="email" placeholder="you@company.com" required /></label>
                  <label><span>Business name</span><input type="text" name="business" placeholder="Your business" required /></label>
                  <label><span>Service required</span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service: Service) => <option value={service.title} key={service.title}>{service.title}</option>)}</select></label>
                  <label className="full-field"><span>Project description</span><textarea name="description" placeholder="What are you building, and where do you want to take it?" rows={4} required /></label>
                  <label><span>Budget range</span><select name="budget" defaultValue="" required><option value="" disabled>Select a range</option><option>Under $5,000</option><option>$5,000 — $10,000</option><option>$10,000 — $25,000</option><option>$25,000+</option></select></label>
                </div>
                <div className="form-submit"><p>We do not send form data to a server. Submitting prepares an email for you to review.</p><button className="button button-primary" type="submit">Prepare enquiry <ArrowUpRight size={16} /></button></div>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand-lockup footer-brand" href="#top"><span className="brand-wordmark">NEXORA</span><span className="brand-submark">Digital</span></a>
          <p>Make your brand<br /><em>impossible to ignore.</em></p>
          <a className="footer-email" href="mailto:hello@nexoradigital.studio">hello@nexoradigital.studio <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom"><span>© 2026 NEXORA Digital. All rights reserved.</span><div className="footer-links"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div><span>Independent creative studio / Worldwide</span></div>
      </footer>
    </div>
  );
}

export default App;
