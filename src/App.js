import { useEffect, useState } from 'react';
import './App.css';
import HeroVisual from './components/HeroVisual';

// Content lives up here so it's easy to edit without digging through JSX.

const tickerItems = [
  'Java 17', 'Spring Boot', 'MCP Servers', 'AI Tool Integration', 'React 19', 'TypeScript', 'PostgreSQL',
  'Redis', 'REST APIs', 'GraphQL', 'Docker', 'Jenkins', 'Prometheus',
  'Grafana',
];

const services = [
  {
    no: 'a.',
    title: 'MCP servers for AI tools',
    body: 'I built an enterprise MCP server from scratch in Java — tools over HTTP, secured with OAuth — so AI assistants like Claude can safely use real APIs and databases. I can build the same for your product: tool design, auth, validation, audit logging and deployment.',
  },
  {
    no: 'b.',
    title: 'Spring Boot REST APIs',
    body: 'CRUD endpoints with JWT or OAuth2 auth, validation, sensible error handling, JPA/Hibernate over PostgreSQL or MySQL, and Swagger docs your frontend team will thank you for.',
  },
  {
    no: 'c.',
    title: 'React dashboards & features',
    body: 'Admin screens, data tables, charts and forms wired to your existing API — or a new one I build alongside. TypeScript, Redux where it earns its place, no component-library soup.',
  },
  {
    no: 'd.',
    title: 'Bug fixes & integrations',
    body: "The stuck ticket: a failing integration, a slow query, an export that dies on large files, Redis caching that isn't caching. I reproduce it first, then fix it with a test.",
  },
  {
    no: 'e.',
    title: 'Small MVPs & internal tools',
    body: 'Login, a handful of screens, a database, deployed. The kind of tool a team uses every day and nobody had time to build properly.',
  },
];

const projects = [
  {
    index: '01',
    featured: true,
    badge: 'Enterprise · MCP',
    title: 'MCP Server for AI Assistants',
    body: 'Designed and built from scratch in Java: a Model Context Protocol server exposing production tools to AI assistants over HTTP transport, secured with OAuth. Tool schemas, input validation and least-privilege access on every call. Two public demos below show the same pattern — controller-level tools, scoped write access, confirm-before-write — both with green CI.',
    tags: ['Java', 'MCP', 'HTTP Transport', 'OAuth', 'AI Integration'],
    links: [
      { label: 'MCP demo ↗', href: 'https://github.com/Vansham-1406/mcp-server-java' },
      { label: 'Weather MCP ↗', href: 'https://github.com/Vansham-1406/weather-mcp-server' },
    ],
  },
  {
    index: '02',
    featured: true,
    badge: 'Internal tool · Nokia',
    title: 'WS Platform Inventory',
    body: "A VM-inventory application I designed and built solo for Nokia's bench infrastructure. Five REST controllers over JPA/Hibernate, scheduled SSH polling of machines, an audit trail for every change, Chart.js dashboards and CSV export — behind Azure SSO. It's an internal tool, so there's no public demo; happy to walk through the architecture on a call.",
    tags: ['Spring Boot 3', 'React 19', 'Vite', 'PostgreSQL', 'Azure SSO / MSAL'],
    links: [],
  },
  {
    index: '03',
    title: 'QueryOverflow',
    body: 'A Q&A platform in the Stack Overflow mould: ask and answer with tagging, search, user profiles and real-time updates. GraphQL API with Apollo on the client, JWT auth, Redux for state.',
    tags: ['React', 'Node / Express', 'GraphQL', 'MongoDB', 'Redux', 'JWT'],
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/Vansham-1406/QueryOverflow' },
    ],
  },
  {
    index: '04',
    title: 'Mailiefy',
    body: 'An intra-organisation email platform — compose, send and receive mail inside a company domain, with JWT/bcrypt authentication and Nodemailer doing the delivery.',
    tags: ['React', 'Node / Express', 'MongoDB', 'JWT', 'Nodemailer'],
    links: [
      { label: 'Live ↗', href: 'https://mailiefy.vercel.app' },
      { label: 'GitHub ↗', href: 'https://github.com/Vansham-1406/mail_server' },
    ],
  },
  {
    index: '05',
    title: 'Healthcare Appointment System',
    body: 'A Flutter app for booking doctor appointments — browse doctors, pick a slot, manage bookings. Built to learn mobile properly rather than wrap a website in a WebView.',
    tags: ['Flutter', 'Dart'],
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/Vansham-1406/HEALTHCARE' },
    ],
  },
];

const skillGroups = [
  { title: 'Languages', items: 'Java · JavaScript · TypeScript · Python · C++ · Dart' },
  { title: 'Frontend', items: 'React 18/19 · Redux · Vite · Material-UI · Bootstrap · HTML/CSS · Flutter' },
  { title: 'Backend', items: 'Spring Boot · MCP Servers · AI Integration · Spring Security / OAuth2 · JPA/Hibernate · REST · GraphQL · Node/Express · Microservices' },
  { title: 'Data', items: 'PostgreSQL · SQL · MongoDB · Redis / Jedis' },
  { title: 'DevOps & observability', items: 'Docker · Jenkins CI/CD · NGINX · Maven · Prometheus · Grafana · Git, GitHub, GitLab · Vercel, Netlify' },
  { title: 'Auth', items: 'JWT · Azure Entra ID / MSAL · bcrypt' },
];

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
];

function SectionHead({ no, id, children }) {
  return (
    <div className="section-head reveal">
      <span className="section-no">{no}</span>
      <h2 id={id}>{children}</h2>
    </div>
  );
}

function TagRow({ tags }) {
  return (
    <p className="tag-row">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </p>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const year = new Date().getFullYear();

  // scroll reveals, counters, card tilt, active nav link
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) document.body.classList.add('reduced-motion');

    const cleanups = [];

    const revealEls = document.querySelectorAll('.reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
              entry.target.style.transitionDelay =
                `${Math.min(i * 70, 280)}ms`;
              entry.target.classList.add('in');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      cleanups.push(() => revealObserver.disconnect());
    }

    function animateCounter(el) {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      if (reducedMotion) {
        el.textContent = target.toFixed(decimals);
        return;
      }
      let start = null;
      const duration = 1300;
      function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const counters = document.querySelectorAll('.counter');
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => counterObserver.observe(el));
      cleanups.push(() => counterObserver.disconnect());
    } else {
      counters.forEach(animateCounter);
    }

    if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.project').forEach((card) => {
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg)` +
            ` rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
        };
        const onLeave = () => {
          card.style.transform = '';
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    if ('IntersectionObserver' in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${entry.target.id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      navLinks.forEach(({ href }) => {
        const target = document.querySelector(href);
        if (target) navObserver.observe(target);
      });
      const contact = document.querySelector('#contact');
      if (contact) navObserver.observe(contact);
      cleanups.push(() => navObserver.disconnect());
    }

    return () => {
      cleanups.forEach((fn) => fn());
      document.body.classList.remove('reduced-motion');
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <a
          className="wordmark"
          href="#top"
          aria-label="Vansham Aggarwal, back to top"
        >
          VA<span className="wordmark-dot">.</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={menuOpen ? 'site-nav open' : 'site-nav'}
          id="site-nav"
          aria-label="Sections"
        >
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={activeSection === href ? 'active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get in touch
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow reveal">
              Bengaluru, India · Java full-stack developer
            </p>
            <h1 id="hero-heading" className="reveal">
              I build the whole thing — <em>React</em> up front,{' '}
              <em>Spring Boot</em> behind it, <em>PostgreSQL</em> underneath.
            </h1>
            <p className="hero-lede reveal">
              I'm Vansham Aggarwal. For the past year and a half I've shipped
              production software at Nokia — monitoring pipelines,
              licence management, internal tools people actually rely on.
              I take on a small number of freelance projects: APIs, dashboards, and the unglamorous bug fixes
              that unblock a release.
            </p>
            <div className="hero-actions reveal">
              <a className="btn btn-solid" href="#work">
                See selected work
              </a>
              <a className="btn btn-outline" href="#contact">
                Start a project
              </a>
              {/* PDF lives in public/ — see README */}
              <a
                className="btn btn-text"
                href="/Vansham_Aggarwal_Resume.pdf"
                download
              >
                Résumé (PDF) ↓
              </a>
            </div>
            <dl className="hero-stats reveal">
              <div>
                <dt>
                  <span
                    className="counter"
                    data-target="1.5"
                    data-decimals="1"
                  >
                    0
                  </span>{' '}
                  yrs
                </dt>
                <dd>professional experience</dd>
              </div>
              <div>
                <dt>
                  <span className="counter" data-target="9">
                    0
                  </span>
                </dt>
                <dd>microservice repos in one monitoring pipeline</dd>
              </div>
              <div>
                <dt>
                  <span className="counter" data-target="50">
                    0
                  </span>
                  +
                </dt>
                <dd>API test cases automated in Jenkins</dd>
              </div>
            </dl>
          </div>
          <HeroVisual />
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              // duplicated list is what makes the loop seamless
              // eslint-disable-next-line react/no-array-index-key
              <span key={`${item}-${i}`}>{item}</span>
            ))}
          </div>
        </div>

        <section className="section" id="about" aria-labelledby="about-heading">
          <SectionHead no="01" id="about-heading">
            About
          </SectionHead>
          <div className="about-grid">
            <div className="about-main reveal">
              <p>
                Most of my work sits where a frontend meets a backend that has
                to be correct. At Nokia I built a Spark monitoring pipeline
                across nine microservice repositories — a Spring Boot job
                listener feeding Redis, a PromQL endpoint, and a custom
                Grafana panel in React and TypeScript — so engineers could
                see what their jobs were doing without digging through logs.
              </p>
              <p>
                I like small, well-scoped problems with a clear definition of
                done: an endpoint that needs auth and validation, a dashboard
                that needs to load fast, an export that has to stream instead
                of timing out. I write the tests, document the API, and tell
                you early if a timeline is unrealistic.
              </p>
            </div>
            <aside className="about-side reveal">
              <figure className="portrait">
                <img
                  src="/photos/vansham-1.jpg"
                  alt="Vansham Aggarwal"
                  width="900"
                  height="1125"
                  loading="lazy"
                />
                <figcaption>Vansham Aggarwal — Bengaluru</figcaption>
              </figure>
              <h3>Currently</h3>
              <ul>
                <li>
                  <strong>Java full-stack developer</strong> — React, Spring
                  Boot and SQL.
                </li>
                <li>
                  <strong>MCA, VIT Vellore</strong> — in progress, 9.60/10.
                </li>
                <li>
                  <strong>Freelance</strong> — open to select projects,
                  roughly 10 hours a week.
                </li>
              </ul>
              <h3>Elsewhere</h3>
              <ul className="link-list">
                <li>
                  <a
                    href="https://github.com/Vansham-1406"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/vansham-aggarwal-a0223a22b"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href="mailto:vanshamaggarwal6@gmail.com">
                    vanshamaggarwal6@gmail.com
                  </a>
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section
          className="section"
          id="services"
          aria-labelledby="services-heading"
        >
          <SectionHead no="02" id="services-heading">
            What I can build for you
          </SectionHead>
          <p className="section-intro reveal">
            Fixed scope, agreed up front. If your project doesn't fit one of
            these, ask anyway — worst case I'll point you to someone better
            suited.
          </p>
          <div className="services-list">
            {services.map((service) => (
              <article className="service reveal" key={service.title}>
                <span className="service-no">{service.no}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <SectionHead no="03" id="experience-heading">
            Experience
          </SectionHead>

          <article className="job reveal">
            <div className="job-meta">
              <p className="job-dates">Aug 2025 — May 2026</p>
              <p className="job-place">
                Nokia Solutions &amp; Networks, Bengaluru
              </p>
            </div>
            <div className="job-body">
              <h3>Software Engineering Intern</h3>
              <ul>
                <li>
                  Built a Spark monitoring pipeline across{' '}
                  <strong>9 microservice repositories</strong>: Spring Boot
                  Spark JobListener, Redis records via Jedis with
                  TTL/eviction, a PromQL REST controller, and a custom
                  Grafana panel plugin in React + TypeScript.
                </li>
                <li>
                  Streamed large Ingress CSV exports with Jackson straight to
                  the HTTP response, with a React UI on top — no more
                  timeouts on big downloads.
                </li>
                <li>
                  Reworked the Licence Management module with near-complete
                  ownership: React 19 UI, addons selector, a monthly-report
                  cron job, and download/expiry tracking via JPA.
                </li>
                <li>
                  Wrote 3 Python sanity scripts covering{' '}
                  <strong>50+ API test cases</strong>, run in Jenkins
                  pre-integration jobs.
                </li>
                <li>
                  Fixed scheduler and user-management callback issues across
                  two repositories; shipped login-page UX improvements.
                </li>
              </ul>
              <TagRow
                tags={[
                  'Java 17', 'Spring Boot', 'MCP Servers', 'AI Tool Integration', 'React', 'TypeScript',
                  'PostgreSQL', 'Redis', 'Prometheus', 'Grafana', 'Jenkins',
                ]}
              />
            </div>
          </article>
        </section>

        <section className="section" id="work" aria-labelledby="work-heading">
          <SectionHead no="04" id="work-heading">
            Selected work
          </SectionHead>
          <div className="projects">
            {projects.map((project) => (
              <article
                key={project.title}
                className={
                  project.featured
                    ? 'project project-featured reveal'
                    : 'project reveal'
                }
              >
                <div className="project-top">
                  <span className="project-index">{project.index}</span>
                  {project.badge && (
                    <span className="project-badge">{project.badge}</span>
                  )}
                  {project.links && (
                    <span className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className="project-link"
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ))}
                    </span>
                  )}
                </div>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
                <TagRow tags={project.tags} />
              </article>
            ))}
          </div>
        </section>

        <section
          className="section"
          id="skills"
          aria-labelledby="skills-heading"
        >
          <SectionHead no="05" id="skills-heading">
            Skills
          </SectionHead>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-group reveal" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          className="section"
          id="education"
          aria-labelledby="education-heading"
        >
          <SectionHead no="06" id="education-heading">
            Education &amp; recognition
          </SectionHead>
          <div className="edu-grid">
            <div className="reveal">
              <h3 className="edu-subhead">Education</h3>
              <article className="edu-item">
                <p className="edu-dates">2024 — present</p>
                <h4>MCA, Vellore Institute of Technology</h4>
                <p>9.60 / 10</p>
              </article>
              <article className="edu-item">
                <p className="edu-dates">2021 — 2024</p>
                <h4>BCA, Chitkara University</h4>
                <p>9.84 / 10</p>
              </article>
            </div>
            <div className="reveal">
              <h3 className="edu-subhead">Recognition</h3>
              <ul className="achievements">
                <li>
                  <strong>Gold Microsoft Learn Student Ambassador</strong>
                </li>
                <li>
                  <strong>President, Computer Society of India</strong> —
                  Chitkara University chapter
                </li>
                <li>
                  <strong>First rank, web development competition</strong> —
                  Innovation Odyssey
                </li>
                <li>
                  Delivered a one-hour WordPress workshop at Chitkara
                  University
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          className="section contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <SectionHead no="07" id="contact-heading">
            Have something to build?
          </SectionHead>
          <div className="contact-body reveal">
            <figure className="portrait portrait-small">
              <img
                src="/photos/vansham-2.jpg"
                alt="Vansham Aggarwal"
                width="900"
                height="1124"
                loading="lazy"
              />
              <figcaption>That's me — say hello</figcaption>
            </figure>
            <p>
              Tell me what you're making, what stack it's on, and when it
              needs to exist. I'll reply with whether I can do it, what it
              would take, and a fixed price or a weekly rate — no obligation
              either way.
            </p>
            <a
              className="contact-email"
              href="mailto:vanshamaggarwal6@gmail.com"
            >
              vanshamaggarwal6@gmail.com
            </a>
            <p className="contact-alt">
              Prefer LinkedIn?{' '}
              <a
                href="https://linkedin.com/in/vansham-aggarwal-a0223a22b"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message me there ↗
              </a>{' '}
              · Code samples on{' '}
              <a
                href="https://github.com/Vansham-1406"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {year} Vansham Aggarwal · Bengaluru, India</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
