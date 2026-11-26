import Navbar from '../components/Navbar';
import Icon from '../components/Icon';
import WorldMap from '../components/WorldMap';
import ContactForm from '../components/ContactForm';
import Logo from '../components/Logo';
import BookCall from '../components/BookCall';
import CursorEffects from '../components/effects/CursorEffects';
import NeuralBackground from '../components/effects/NeuralBackground';
import HeroSceneLoader from '../components/effects/HeroSceneLoader';
import { Counter, Magnetic, RevealObserver, RotatingWords, Tilt } from '../components/effects/Interactive';
import {
  company,
  faqs,
  hubs,
  offices,
  perks,
  pillars,
  process,
  products,
  roadmap,
  roles,
  stats,
  team,
  testimonials,
  values,
  work,
} from '../lib/content';

const industries = ['Healthcare', 'Finance', 'Education', 'Retail', 'Logistics', 'Agriculture', 'Government', 'Energy', 'Media', 'Travel', 'Manufacturing', 'Telecom'];
const partners = ['NOVARETAIL', 'HELIX BANK', 'BRIGHTPATH', 'ORBITAL', 'KINETICA', 'SOLARIS', 'MERIDIAN', 'QUANTA', 'AURORA AIR', 'VERTEX'];

function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: React.ReactNode; text?: string; light?: boolean }) {
  return (
    <div className={`section-head reveal ${light ? 'light' : ''}`}>
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

const initials = (n: string) =>
  n
    .replace('Dr. ', '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

export default function Home() {
  return (
    <>
      <NeuralBackground />
      <CursorEffects />
      <RevealObserver />
      <Navbar />

      <main id="top">
        {/* ============================== HERO ============================== */}
        <section className="hero">
          <div className="hero-bg" aria-hidden>
            <div className="aurora a1" />
            <div className="aurora a2" />
            <div className="aurora a3" />
            <div className="hero-brain" />
            <div className="hero-grid" />
          </div>

          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="pill reveal">
                <span className="pill-live" /> 東京発 · Founded in Tokyo, 2026 · Now hiring
              </span>
              <h1 className="reveal" style={{ ['--d' as string]: '.08s' }}>
                AI for everyone.
                <br />
                Let AI handle <RotatingWords words={['everything.', 'your business.', 'your busywork.', 'your day.']} />
              </h1>
              <p className="hero-sub reveal" style={{ ['--d' as string]: '.16s' }}>
                {company.vision}
              </p>
              <div className="hero-ctas reveal" style={{ ['--d' as string]: '.24s' }}>
                <Magnetic>
                  <a href="#platform" className="btn btn-primary btn-lg">
                    Explore the platform <Icon name="arrow" size={18} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href="#about" className="btn btn-ghost btn-lg">
                    <span className="play">
                      <Icon name="play" size={14} />
                    </span>
                    Our vision
                  </a>
                </Magnetic>
              </div>
              <div className="hero-trust reveal" style={{ ['--d' as string]: '.32s' }}>
                <div className="avatars">
                  {team.slice(0, 5).map((m) => (
                    <span key={m.name} className={`avatar-sm ${m.grad}`}>
                      {initials(m.name)[0]}
                    </span>
                  ))}
                </div>
                <div>
                  <strong>Born in Tokyo, built for the world</strong>
                  <span>A team building AI for 8 billion people</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="scene">
                <HeroSceneLoader />
              </div>
              <div className="float-card fc-1 glass">
                <span className="fc-icon g-pink">
                  <Icon name="agent" size={18} />
                </span>
                <div>
                  <strong>Agent finished</strong>
                  <span>Q4 report · 3 min</span>
                </div>
              </div>
              <div className="float-card fc-2 glass">
                <span className="fc-icon g-cyan">
                  <Icon name="globe" size={18} />
                </span>
                <div>
                  <strong>94 languages</strong>
                  <span>understood natively</span>
                </div>
              </div>
              <div className="float-card fc-3 glass">
                <div className="mini-bars">
                  {[40, 65, 50, 80, 70, 95].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div>
                  <strong>+312%</strong>
                  <span>productivity</span>
                </div>
              </div>
            </div>
          </div>

          <a href="#about" className="scroll-cue" aria-label="Scroll down">
            <span />
          </a>
        </section>

        {/* ============================ MARQUEE ============================= */}
        <section className="marquee-band" aria-label="Industries and partners">
          <div className="marquee">
            <div className="marquee-track">
              {[...industries, ...industries].map((t, i) => (
                <span key={i}>
                  {t} <Icon name="spark" size={16} />
                </span>
              ))}
            </div>
          </div>
          <div className="marquee reverse">
            <div className="marquee-track">
              {[...partners, ...partners].map((t, i) => (
                <span key={i} className="partner">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== ABOUT: VISION/MISSION/GOAL ================== */}
        <section id="about" className="section about">
          <div className="about-art" aria-hidden />
          <div className="container">
            <SectionHead
              eyebrow="About Hoshimi"
              title={
                <>
                  A world where <span className="grad-text">everyone uses AI</span>, and AI takes care of the rest.
                </>
              }
              text="We founded Hoshimi in Tokyo in 2026 with one belief: AI should not be a privilege. It should be as everyday as electricity, helping every person, in every country, with everything."
            />

            <div className="pillars">
              {pillars.map((p, i) => (
                <div key={p.tag} className="reveal" style={{ ['--d' as string]: `${i * 0.1}s` }}>
                  <Tilt className={`pillar pillar-${p.color}`}>
                    <span className="pillar-tag">{p.tag}</span>
                    <h3 className="pop">{p.title}</h3>
                    <p>{p.text}</p>
                    <span className="pillar-orb" />
                  </Tilt>
                </div>
              ))}
            </div>

            <div className="vision-banner reveal">
              <div className="vision-quote">
                <span className="quote-mark">“</span>
                <p>
                  Our vision: <strong>AI used widely, by everyone.</strong> Our goal: <strong>expand across the whole world</strong> and grow into a{' '}
                  <span className="grad-text">top-class AI company</span>.
                </p>
                <span className="vision-sign">Haruto Takahashi, Co-founder & CEO</span>
              </div>
              <div className="values">
                {values.map((v, i) => (
                  <div key={v.title} className="value">
                    <span className="value-num">0{i + 1}</span>
                    <div>
                      <h4>{v.title}</h4>
                      <p>{v.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== STATS ============================= */}
        <section className="stats-band">
          <div className="stats-waves" aria-hidden />
          <div className="container stats">
            {stats.map((s, i) => (
              <div key={s.label} className="stat reveal" style={{ ['--d' as string]: `${i * 0.08}s` }}>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================ PLATFORM ============================ */}
        <section id="platform" className="section platform">
          <div className="circuit-bg" aria-hidden />
          <div className="container">
            <SectionHead
              eyebrow="The platform"
              title={
                <>
                  One platform. <span className="grad-text">Every kind of AI.</span>
                </>
              }
              text="From a personal assistant in your pocket to autonomous agents running global operations, Hoshimi gives everyone the AI they need."
            />
            <div className="products">
              {products.map((p, i) => (
                <div key={p.name} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
                  <Tilt className="product glass" max={10}>
                    <span className={`product-icon ${p.grad} pop`}>
                      <Icon name={p.icon} size={26} />
                    </span>
                    <span className="product-kind">{p.kind}</span>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <a href="#contact" className="product-link">
                      Learn more <Icon name="arrow" size={16} />
                    </a>
                  </Tilt>
                </div>
              ))}
            </div>

            <div className="process reveal">
              <div className="process-head">
                <h3>How we work with you</h3>
                <p>From idea to AI running in production, in weeks.</p>
              </div>
              <ol className="process-steps">
                {process.map((s) => (
                  <li key={s.step}>
                    <span className="step-num">{s.step}</span>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ============================== WORK ============================== */}
        <section id="work" className="section work">
          <div className="container">
            <SectionHead
              eyebrow="Our work"
              title={
                <>
                  Real AI, <span className="grad-text">real impact</span>, around the world.
                </>
              }
              text="Flagship programs we are building with our launch partners to help millions of people every day."
            />
            <div className="work-grid">
              {work.map((w, i) => (
                <article key={w.title} className={`work-card reveal ${i === 0 || i === 3 || i === 4 ? 'wide' : ''}`} style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
                  <div className="work-img" style={{ backgroundImage: `url(${w.img})` }} />
                  <div className="work-shade" />
                  <div className="work-body">
                    <span className="work-sector">{w.sector}</span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                    <span className="work-result">{w.result}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="testimonials">
              {testimonials.map((t, i) => (
                <figure key={t.name} className="testimonial glass reveal" style={{ ['--d' as string]: `${i * 0.1}s` }}>
                  <div className="stars">★★★★★</div>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <span className={`avatar-sm ${['g-pink', 'g-violet', 'g-cyan'][i]}`}>{initials(t.name)}</span>
                    <span>
                      <strong>{t.name}</strong>
                      {t.role}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ============================= GLOBAL ============================= */}
        <section id="global" className="section global">
          <div className="global-bg" aria-hidden>
            <div className="aurora a1" />
            <div className="aurora a3" />
          </div>
          <div className="container">
            <SectionHead
              light
              eyebrow="From Tokyo to the world"
              title={
                <>
                  Born in Tokyo. <span className="grad-text-bright">Growing everywhere.</span>
                </>
              }
              text={`${company.goal} Starting from our Tokyo headquarters, we are opening ${hubs.length - 1} hubs across every continent.`}
            />
            <div className="map-wrap reveal">
              <WorldMap />
            </div>

            <div className="roadmap">
              {roadmap.map((r, i) => (
                <div key={r.year} className={`milestone reveal ${r.now ? 'now' : ''}`} style={{ ['--d' as string]: `${i * 0.08}s` }}>
                  <span className="milestone-year">{r.year}</span>
                  <span className="milestone-dot" />
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                  {r.now && <span className="now-badge">We are here</span>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== TEAM ============================== */}
        <section id="team" className="section team">
          <div className="container">
            <SectionHead
              eyebrow="Our team"
              title={
                <>
                  The people making <span className="grad-text">AI for everyone</span> real.
                </>
              }
              text="A Tokyo-born team of researchers, engineers, designers and builders, united by one mission."
            />
            <div className="team-grid">
              {team.map((m, i) => (
                <div key={m.name} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 0.08}s` }}>
                  <Tilt className={`member ${m.hiring ? 'member-hiring' : ''}`} max={14}>
                    {m.hiring && <span className="hiring-badge">We&apos;re hiring</span>}
                    <div className={`member-photo ${m.grad}`}>
                      <span className="member-initials pop">{initials(m.name)}</span>
                      <span className="member-ring" />
                    </div>
                    <h3>{m.name}</h3>
                    <span className="member-role">{m.role}</span>
                    <p>{m.bio}</p>
                    {m.hiring && (
                      <div className="member-cta">
                        <BookCall className="btn btn-primary btn-sm">
                          <Icon name="phone" size={16} /> Book a call with Akira
                        </BookCall>
                      </div>
                    )}
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CAREERS ============================= */}
        <section id="careers" className="section careers">
          <div className="container careers-inner">
            <div className="careers-copy reveal">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Careers
              </span>
              <h2>
                Help us put AI in the hands of <span className="grad-text">8 billion people.</span>
              </h2>
              <p>We are a brand-new Tokyo startup hiring our founding team across research, engineering, design and global expansion. Join early and shape what the world will use tomorrow.</p>
              <ul className="perks">
                {perks.map((p) => (
                  <li key={p}>
                    <span className="perk-check">
                      <Icon name="check" size={14} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="roles reveal" style={{ ['--d' as string]: '.12s' }}>
              {roles.map((r) => (
                <BookCall key={r.title} className="role glass">
                  <div>
                    <h4>{r.title}</h4>
                    <span>
                      {r.team} · {r.place}
                    </span>
                  </div>
                  <span className="role-arrow">
                    <Icon name="arrow" size={18} />
                  </span>
                </BookCall>
              ))}
              <div className="hiring-card">
                <span className="avatar-sm g-cyan hiring-avatar">AS</span>
                <div>
                  <strong>Talk directly with Akira Sato</strong>
                  <span>Hiring Manager · 30-minute video call, no cover letter needed</span>
                </div>
                <BookCall className="btn btn-light btn-sm" />
              </div>
            </div>
          </div>
        </section>

        {/* =============================== FAQ ============================== */}
        <section className="section faq">
          <div className="container faq-inner">
            <SectionHead eyebrow="FAQ" title="Questions, answered." text="Can’t find what you’re looking for? Our team is one message away." />
            <div className="faq-list reveal">
              {faqs.map((f, i) => (
                <details key={f.q} className="faq-item glass" open={i === 0}>
                  <summary>
                    {f.q}
                    <span className="faq-plus" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================= CONTACT ============================ */}
        <section id="contact" className="section contact">
          <div className="contact-bg" aria-hidden />
          <div className="container contact-inner">
            <div className="contact-copy reveal">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Contact
              </span>
              <h2>
                Let’s build your <span className="grad-text">AI future</span> together.
              </h2>
              <p>Tell us what you want AI to handle. Our team replies within one business day, in your language.</p>
              <ul className="contact-list">
                <li>
                  <span className="ci g-pink">
                    <Icon name="mail" size={18} />
                  </span>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </li>
                <li>
                  <span className="ci g-violet">
                    <Icon name="phone" size={18} />
                  </span>
                  <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                </li>
              </ul>
              <div className="contact-call glass">
                <div>
                  <strong>Want to join the team?</strong>
                  <span>Book a call with our hiring manager, Akira Sato.</span>
                </div>
                <BookCall className="btn btn-primary btn-sm" />
              </div>
              <div className="offices">
                {offices.map((o) => (
                  <div key={o.city} className="office glass">
                    <Icon name="pin" size={18} />
                    <div>
                      <strong>
                        {o.city} <em>{o.note}</em>
                      </strong>
                      <span>{o.addr}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal" style={{ ['--d' as string]: '.12s' }}>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* ============================== CTA =============================== */}
        <section className="cta-band">
          <div className="container">
            <div className="cta-card reveal">
              <div className="cta-glow" aria-hidden />
              <h2>The future is AI for everyone. Start today.</h2>
              <p>Be among the first to build the future of AI with Hoshimi, from Tokyo to the world.</p>
              <div className="cta-actions">
                <Magnetic>
                  <a href="#contact" className="btn btn-light btn-lg">
                    Get early access <Icon name="arrow" size={18} />
                  </a>
                </Magnetic>
                <BookCall className="btn btn-outline-light btn-lg">
                  <Icon name="phone" size={18} /> Book a call
                </BookCall>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================== FOOTER ============================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <Logo />
              <p>{company.tagline}</p>
              <form className="newsletter">
                <input type="email" placeholder="Your email" aria-label="Email for newsletter" />
                <button type="button" className="btn btn-primary btn-sm">
                  Subscribe
                </button>
              </form>
            </div>
            <div className="footer-cols">
              <div>
                <h5>Company</h5>
                <a href="#about">About</a>
                <a href="#team">Team</a>
                <a href="#careers">Careers</a>
                <a href="#global">Global</a>
              </div>
              <div>
                <h5>Platform</h5>
                {products.slice(0, 4).map((p) => (
                  <a key={p.name} href="#platform">
                    {p.name}
                  </a>
                ))}
              </div>
              <div>
                <h5>Resources</h5>
                <a href="#work">Case studies</a>
                <a href="#contact">Documentation</a>
                <a href="#contact">Trust & safety</a>
                <a href="#contact">Press</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {company.founded} Hoshimi AI K.K. · Founded in Tokyo, Japan. All rights reserved.</span>
            <div className="footer-contact">
              <a href={`tel:${company.phoneHref}`}>
                <Icon name="phone" size={16} /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`}>
                <Icon name="mail" size={16} /> {company.email}
              </a>
            </div>
          </div>
          <div className="footer-giant" aria-hidden>
            HOSHIMI
          </div>
        </div>
      </footer>
    </>
  );
}
