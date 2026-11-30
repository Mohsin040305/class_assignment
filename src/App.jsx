
import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation
} from 'react-router-dom';
import './App.css';

const EMAIL = 'mistrymohsin4@gmail.com';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' },
];

const SKILLS = [
  { group: 'Frontend', items: ['HTML & CSS', 'JavaScript', 'ReactJS'] },
  { group: 'Backend', items: ['NodeJS', 'ExpressJS'] },
  { group: 'Databases', items: ['MongoDB', 'SQL & DBMS'] },
  { group: 'Languages', items: ['Python', 'Java'] },
];

const FILTERS = ['All', 'Full Stack', 'Frontend'];

const PROJECTS = [
  {
    title: 'Job Board',
    kind: 'Full Stack',
    preview: 'jobs',
    description:
      'Students can browse and apply for jobs, and recruiters can post openings and review applicants.',
    tech: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
  },
  {
    title: 'Ecommerce Web App',
    kind: 'Full Stack',
    preview: 'shop',
    description:
      'Sellers can list products and customers can browse and order them.',
    tech: ['ReactJS', 'NodeJS', 'ExpressJS', 'MongoDB'],
  },
  {
    title: 'Personal Portfolio',
    kind: 'Frontend',
    preview: 'portfolio',
    description:
      'A responsive one-page portfolio that shows my profile, skills and projects.',
    tech: ['ReactJS', 'CSS'],
  },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function useScrollProgress() {
  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;

      document.documentElement.style.setProperty('--progress', p);
    };

    update();

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
}

const CODE_LINES = [
  { i: 0, w: 90, c: 'teal' },
  { i: 1, w: 150, c: 'white' },
  { i: 1, w: 110, c: 'grey' },
  { i: 2, w: 170, c: 'teal' },
  { i: 2, w: 80, c: 'grey' },
  { i: 1, w: 60, c: 'white' },
  { i: 0, w: 40, c: 'teal' },
];

function HeroArt() {
  return (
    <svg
      className="art"
      viewBox="0 0 520 400"
      role="img"
      aria-label="Illustration of a laptop showing code"
    >
      <circle cx="260" cy="200" r="170" className="art-glow" />

      <rect x="70" y="70" width="330" height="230" rx="16" className="art-win" />
      <rect x="40" y="300" width="390" height="16" rx="8" className="art-base" />
      <rect x="205" y="300" width="60" height="6" rx="3" className="art-notch" />

      <circle cx="96" cy="96" r="5" className="dot-teal" />
      <circle cx="114" cy="96" r="5" className="dot-white" />
      <circle cx="132" cy="96" r="5" className="dot-grey" />

      {CODE_LINES.map((l, idx) => (
        <rect
          key={idx}
          x={96 + l.i * 20}
          y={124 + idx * 24}
          width={l.w}
          height="10"
          rx="5"
          className={`line-${l.c}`}
        />
      ))}

      <rect x="140" y="268" width="8" height="12" className="cursor" />

      <g transform="translate(440 96)" className="atom">
        <ellipse rx="46" ry="17" />
        <ellipse rx="46" ry="17" transform="rotate(60)" />
        <ellipse rx="46" ry="17" transform="rotate(120)" />
        <circle r="7" className="atom-core" />
      </g>

      <g transform="translate(30 40)">
        <rect width="78" height="34" rx="17" className="chip" />
        <text x="39" y="22" textAnchor="middle">
          &lt;/&gt;
        </text>
      </g>

      <g transform="translate(400 330)">
        <rect width="78" height="34" rx="17" className="chip" />
        <text x="39" y="22" textAnchor="middle">
          {'{ }'}
        </text>
      </g>

      <g transform="translate(14 250)">
        <rect width="60" height="34" rx="17" className="chip" />
        <text x="30" y="22" textAnchor="middle">
          JS
        </text>
      </g>
    </svg>
  );
}

function ContactArt() {
  return (
    <svg
      className="art art-small"
      viewBox="0 0 300 260"
      role="img"
      aria-label="Illustration of growing bars"
    >
      <line x1="20" y1="230" x2="280" y2="230" className="art-axis" />
      <rect x="50" y="160" width="44" height="70" rx="6" className="bar bar-1" />
      <rect x="120" y="110" width="44" height="120" rx="6" className="bar bar-2" />
      <rect x="190" y="50" width="44" height="180" rx="6" className="bar bar-3" />
      <polyline points="40,140 110,92 176,60 226,22" className="art-arrow" />
      <polyline points="206,20 228,20 228,42" className="art-arrow" />
    </svg>
  );
}

function Preview({ type }) {
  return (
    <svg className="preview" viewBox="0 0 320 190" aria-hidden="true">
      <rect x="1" y="1" width="318" height="188" rx="12" className="pv-frame" />
      <rect x="1" y="1" width="318" height="26" rx="12" className="pv-bar" />
      <circle cx="18" cy="14" r="4" className="dot-teal" />
      <circle cx="32" cy="14" r="4" className="dot-white" />
      <circle cx="46" cy="14" r="4" className="dot-grey" />

      {type === 'jobs' && (
        <g>
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(20 ${42 + n * 44})`}>
              <rect width="170" height="36" rx="8" className="pv-card" />
              <circle cx="20" cy="18" r="9" className="pv-teal" />
              <rect x="38" y="9" width="80" height="7" rx="3.5" className="pv-white" />
              <rect x="38" y="22" width="56" height="6" rx="3" className="pv-grey" />
            </g>
          ))}

          <rect x="206" y="42" width="96" height="124" rx="10" className="pv-card" />
          <rect x="218" y="56" width="60" height="8" rx="4" className="pv-white" />
          <rect x="218" y="74" width="72" height="6" rx="3" className="pv-grey" />
          <rect x="218" y="86" width="50" height="6" rx="3" className="pv-grey" />
          <rect x="218" y="138" width="72" height="18" rx="9" className="pv-teal" />
        </g>
      )}

      {type === 'shop' && (
        <g>
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(${20 + n * 98} 42)`}>
              <rect width="88" height="96" rx="10" className="pv-card" />
              <rect
                x="10"
                y="10"
                width="68"
                height="50"
                rx="6"
                className={n === 1 ? 'pv-teal' : 'pv-soft'}
              />
              <rect x="10" y="68" width="46" height="7" rx="3.5" className="pv-white" />
              <rect x="10" y="81" width="28" height="6" rx="3" className="pv-grey" />
            </g>
          ))}

          <rect x="20" y="150" width="280" height="24" rx="12" className="pv-card" />
          <rect x="226" y="154" width="70" height="16" rx="8" className="pv-teal" />
        </g>
      )}

      {type === 'portfolio' && (
        <g>
          <rect x="24" y="52" width="130" height="14" rx="7" className="pv-white" />
          <rect x="24" y="74" width="100" height="14" rx="7" className="pv-teal" />
          <rect x="24" y="102" width="150" height="7" rx="3.5" className="pv-grey" />
          <rect x="24" y="116" width="120" height="7" rx="3.5" className="pv-grey" />
          <rect x="24" y="140" width="64" height="20" rx="10" className="pv-teal" />
          <circle cx="248" cy="108" r="46" className="pv-soft" />
          <circle cx="248" cy="108" r="26" className="pv-teal" />
        </g>
      )}
    </svg>
  );
}

const SECTION_IDS = NAV.map((n) => n.id);

function PortfolioPage() {
  const active = useActiveSection(SECTION_IDS);
  const location = useLocation();

  // Scroll to the section when the URL changes.
  useEffect(() => {
    const sectionId =
      location.pathname === '/'
        ? 'home'
        : location.pathname.slice(1);

    const targetId = SECTION_IDS.includes(sectionId)
      ? sectionId
      : 'home';

    document.getElementById(targetId)?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [location.pathname]);

  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  useScrollProgress();

  const shown = PROJECTS.filter(
    (p) => filter === 'All' || p.kind === filter
  );

  const onChange = (e) =>
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));

  const onSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Project enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name} (${form.email})`
    );

    window.location.href =
      `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="progress" aria-hidden="true" />

      <header className="topbar">
        <div className="wrap topbar-inner">
          <Link to="/home" className="brand">
            Mosin
          </Link>

          <nav aria-label="Sections">
            {NAV.map((item) => (
              <Link
                key={item.id}
                to={`/${item.id}`}
                className={active === item.id ? 'active' : ''}
                aria-current={
                  active === item.id ? 'page' : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero doodles">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1>
                FULL STACK
                <span>WEB DEVELOPER</span>
              </h1>

              <p className="lead">
                Hi, I'm Mosin, an MCA student who enjoys programming, web
                development and learning new technologies.
              </p>

              <div className="actions">
                <a href={`mailto:${EMAIL}`} className="pill pill-teal">
                  Hire me
                </a>

                <Link to="/works" className="pill pill-dark">
                  View projects
                </Link>
              </div>
            </div>

            <HeroArt />
          </div>

          <Link
            to="/about"
            className="scroll-box"
            aria-label="Scroll to About"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              aria-hidden="true"
            >
              <path
                d="M12 4v15M6 13l6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </section>

        <section id="about" className="section deep doodles">
          <div className="wrap two">
            <div>
              <h2>
                About <span>me</span>
              </h2>

              <p className="copy">
                I am pursuing a Master of Computer Applications (MCA). I enjoy
                learning programming languages, solving problems and creating
                useful applications.
              </p>

              <p className="copy">
                My goal is to improve my technical skills and build a
                successful career in the IT industry.
              </p>
            </div>

            <pre className="codecard" aria-label="Quick facts about Mosin">
              <code>
                <span className="k">const</span>{' '}
                <span className="v">mosin</span> = {'{'}
                {'\n'}  education: <span className="s">'MCA'</span>,
                {'\n'}  stack: [<span className="s">'React'</span>, <span className="s">'Node'</span>,
                {'\n'}          <span className="s">'Express'</span>, <span className="s">'MongoDB'</span>],
                {'\n'}  learning: <span className="s">'every day'</span>,
                {'\n'}  goal: <span className="s">'skilled IT professional'</span>
                {'\n'}{'}'};
              </code>
            </pre>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="wrap">
            <h2>
              My <span>skills</span>
            </h2>

            <p className="intro">
              Technologies I use and am still learning.
            </p>

            <div className="skill-grid">
              {SKILLS.map((g) => (
                <div className="skill-card" key={g.group}>
                  <h3>{g.group}</h3>

                  <ul className="chips">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="works" className="section deep doodles">
          <div className="wrap">
            <h2>
              My recent <span>works</span>
            </h2>

            <div className="filters" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={filter === f ? 'on' : ''}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="works-grid">
              {shown.map((p) => (
                <article className="work" key={p.title}>
                  <Preview type={p.preview} />

                  <h3>{p.title}</h3>
                  <p>{p.description}</p>

                  <ul className="chips small">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap contact-grid">
            <div className="contact-intro">
              <h2>
                Got a project in <span>mind?</span>
              </h2>

              <ContactArt />
            </div>

            <form className="form" onSubmit={onSubmit}>
              <div className="row">
                <label>
                  Your name
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Name"
                    required
                  />
                </label>

                <label>
                  Your email
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="Email"
                    required
                  />
                </label>
              </div>

              <label>
                Your message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Message"
                  rows="6"
                  required
                />
              </label>

              <button type="submit" className="pill pill-teal">
                Send message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <nav aria-label="Footer">
            {NAV.map((item) => (
              <Link key={item.id} to={`/${item.id}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <a className="foot-mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>

          <p>Made by Mosin © 2026</p>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/home" element={<PortfolioPage />} />
        <Route path="/about" element={<PortfolioPage />} />
        <Route path="/skills" element={<PortfolioPage />} />
        <Route path="/works" element={<PortfolioPage />} />
        <Route path="/contact" element={<PortfolioPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
