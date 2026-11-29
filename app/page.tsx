import Navbar from '../components/Navbar';
import Icon from '../components/Icon';
import WorldMap from '../components/WorldMap';
import ContactForm from '../components/ContactForm';
import BookCall from '../components/BookCall';
import Logo, { Hanko } from '../components/Logo';
import SakuraField from '../components/effects/SakuraField';
import Cursor from '../components/effects/Cursor';
import {
  Counter,
  FlipCard,
  HorizontalScroll,
  Magnetic,
  RevealObserver,
  ScrollProgress,
  Tilt,
  ToriiSceneLazy,
  WordFlip,
} from '../components/effects/Interactive';
import {
  company,
  faqs,
  heroWords,
  hubs,
  meeting,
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

const KANJI_NUM = ['壱', '弐', '参', '肆', '伍', '陸', '漆', '捌', '玖'];

/** Family-name characters shown inside each team member's ensō. */
const sealName = (jp: string) => (jp.includes(' ') ? jp.split(' ')[0] : jp.split('・').pop() ?? jp);

function Heading({ jp, en, title, light = false, center = false }: { jp: string; en: string; title: React.ReactNode; light?: boolean; center?: boolean }) {
  return (
    <div className={`heading rv ${light ? 'light' : ''} ${center ? 'center' : ''}`}>
      <div className="heading-mark">
        <span className="heading-jp">{jp}</span>
        <span className="heading-en">{en}</span>
      </div>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* noren curtain intro */}
      <div className="curtain" aria-hidden>
        <div className="curtain-panel left">
          <span>虹</span>
        </div>
        <div className="curtain-panel right">
          <span>NIJIROS</span>
        </div>
      </div>

      <SakuraField />
      <Cursor />
      <RevealObserver />
      <Navbar />

      <main id="top">
        {/* ================================ HERO ================================ */}
        <section className="hero">
          <div className="hero-scene">
            <ToriiSceneLazy />
          </div>
          <div className="hero-veil" aria-hidden />
          <div className="hero-vertical" aria-hidden>
            <span className="hv-main">
              誰もが、<span className="tcy">AI</span>と。
            </span>
            <span className="hv-sub">東京 · 二〇二六年創業</span>
          </div>
          <div className="wrap hero-inner">
            <p className="eyebrow rv">
              <span className="eyebrow-line" /> Founded in Tokyo · 2026 · 令和八年
            </p>
            <h1 className="rv" style={{ ['--d' as string]: '.1s' }}>
              <span className="h1-a">AI training for everyone.</span>
              <span className="h1-b">
                Master AI for <WordFlip words={heroWords} />
              </span>
            </h1>
            <p className="hero-sub rv" style={{ ['--d' as string]: '.2s' }}>
              {company.vision}
            </p>
            <div className="hero-ctas rv" style={{ ['--d' as string]: '.3s' }}>
              <Magnetic>
                <BookCall className="btn btn-shu btn-lg">
                  <span className="btn-jp">予約</span> Book a call with {meeting.host.split(' ')[0]}
                </BookCall>
              </Magnetic>
              <Magnetic>
                <a href="#arts" className="btn btn-line-light btn-lg" data-cursor="見る Explore">
                  Explore our programs <Icon name="arrow" size={18} />
                </a>
              </Magnetic>
            </div>
          </div>
          <div className="wrap hero-stats">
            {stats.map((s, i) => (
              <div key={s.label} className="hstat rv" style={{ ['--d' as string]: `${0.35 + i * 0.08}s` }}>
                <span className="hstat-jp">{s.jp}</span>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span className="hstat-en">{s.label}</span>
              </div>
            ))}
          </div>
          <a href="#philosophy" className="scroll-cue" aria-label="Scroll down">
            <span>SCROLL</span>
            <i />
          </a>
        </section>

        {/* ============================== MARQUEE ============================== */}
        <div className="ribbon" aria-hidden>
          <div className="ribbon-track">
            {Array.from({ length: 4 }).map((_, k) => (
              <span key={k}>
                <b>AIの学びを、すべての人へ</b> <i>●</i> <em>AI training for everyone</em> <i>●</i> <b>パートナーと、共に創る</b> <i>●</i> <em>Built with our partners</em> <i>●</i>
              </span>
            ))}
          </div>
        </div>

        {/* ============================= PHILOSOPHY ============================= */}
        <section id="philosophy" className="sec washi philosophy">
          <div className="wrap">
            <div className="philo-top">
              <div className="enso-wrap rv">
                <div className="enso" />
                <span className="enso-text">
                  夢<small>yume · dream</small>
                </span>
              </div>
              <div className="philo-copy">
                <Heading
                  jp="理念"
                  en="Our philosophy"
                  title={
                    <>
                      A world where <span className="shu">everyone</span> can use AI well.
                    </>
                  }
                />
                <p className="lead rv">
                  Nijiros takes its name from 虹 (niji), meaning “rainbow.” It was founded in Tokyo in 2026 on one belief: knowing how to use AI should not be a privilege. Like a rainbow, these skills should reach everyone, in every
                  country. We get them there together with partners on the ground.
                </p>
                <figure className="quote rv">
                  <blockquote>
                    Our vision is AI training for everyone, delivered with partners we trust. Our goal is to reach the whole world and grow into a world-class AI training company.
                  </blockquote>
                  <figcaption>
                    <span className="sign-seal">森本</span>
                    <span>
                      <strong>Sota Morimoto · 森本 蒼太</strong>
                      Co-founder &amp; CEO
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="scrolls">
              {pillars.map((p, i) => (
                <article key={p.tag} className="kakejiku rv" style={{ ['--d' as string]: `${i * 0.12}s` }}>
                  <span className="rod top" />
                  <div className="kj-paper">
                    <span className="kj-tag">
                      {KANJI_NUM[i]} · {p.tag}
                    </span>
                    <span className="kj-kanji">{p.kanji}</span>
                    <span className="kj-reading">{p.reading}</span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <span className="kj-seal">{p.kanji}</span>
                  </div>
                  <span className="rod bottom" />
                </article>
              ))}
            </div>

            <div className="values">
              {values.map((v, i) => (
                <div key={v.title} className="value rv" style={{ ['--d' as string]: `${i * 0.08}s` }}>
                  <span className="value-num">{v.num}</span>
                  <h4>
                    {v.title} <small>{v.jp}</small>
                  </h4>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== PLATFORM ============================== */}
        <section id="arts" className="sec indigo arts">
          <div className="wrap">
            <Heading
              light
              jp="注力分野"
              en="Our focus"
              title={
                <>
                  AI training <span className="gold">with partners.</span>
                </>
              }
            />
            <p className="sec-lead light rv">Six programs, built and delivered with partner companies, schools and governments. From first steps to building real AI systems.</p>
            <div className="arts-grid">
              {products.map((p, i) => (
                <div key={p.name} className="rv" style={{ ['--d' as string]: `${(i % 3) * 0.1}s` }}>
                  <Tilt className="art-card" max={8}>
                    <span className="art-glare" aria-hidden />
                    <span className="art-num">{KANJI_NUM[i]}</span>
                    <span className="art-kanji">{p.kanji}</span>
                    <span className="art-kind">{p.kind}</span>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <a href="#contact" className="art-link" data-cursor="相談 Ask">
                      Ask about this program <Icon name="arrow" size={15} />
                    </a>
                  </Tilt>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =============================== THE WAY =============================== */}
        <section className="sec washi way">
          <div className="way-mountains" aria-hidden />
          <div className="wrap">
            <Heading jp="道" en="How we work" title="From first conversation to a confident, AI-ready team, in weeks." center />
            <ScrollProgress className="path">
              <span className="path-line" aria-hidden>
                <span />
              </span>
              {process.map((s, i) => (
                <div key={s.title} className={`step rv ${i % 2 ? 'right' : 'left'}`}>
                  <span className="step-seal">{s.num}</span>
                  <div className="step-body">
                    <span className="step-jp">{s.jp}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </ScrollProgress>
          </div>
        </section>

        {/* ================================ EMAKI ================================ */}
        <section id="emaki" className="emaki">
          <HorizontalScroll>
            <div className="emaki-intro">
              <span className="emaki-v" aria-hidden>
                絵巻
              </span>
              <div>
                <span className="heading-en">Partner stories</span>
                <h2>
                  An emaki of <span className="gold">real impact.</span>
                </h2>
                <p>Like a picture scroll, each panel shows the kind of program we are building with partners. Illustrative examples. Scroll to unroll →</p>
              </div>
            </div>
            {work.map((w, i) => (
              <article key={w.title} className="panel" data-cursor="絵巻 View">
                <div className="panel-img" style={{ backgroundImage: `url(${w.img})` }} />
                <div className="panel-body">
                  <span className="panel-seal">{w.kanji}</span>
                  <div>
                    <span className="panel-meta">
                      {KANJI_NUM[i]} · {w.sector}
                    </span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                    <span className="panel-result">{w.result}</span>
                  </div>
                </div>
              </article>
            ))}
            <div className="emaki-end">
              <span>終</span>
              <p>More stories are being written.</p>
            </div>
          </HorizontalScroll>
        </section>

        {/* ================================ VOICES ================================ */}
        <section className="sec washi voices">
          <div className="wrap">
            <Heading jp="パートナーの声" en="Voices" title="Words from our partners." center />
            <div className="voice-grid">
              {testimonials.map((t, i) => (
                <figure key={t.name} className="voice rv" style={{ ['--d' as string]: `${i * 0.1}s` }}>
                  <span className="bracket open">「</span>
                  <blockquote>{t.quote}</blockquote>
                  <span className="bracket close">」</span>
                  <figcaption>
                    <strong>{t.name}</strong>
                    {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================================ WORLD ================================ */}
        <section id="world" className="sec sumi world">
          <div className="world-sun" aria-hidden />
          <div className="wrap">
            <Heading
              light
              jp="世界へ"
              en="From Tokyo to the world"
              title={
                <>
                  Rising in Tokyo. <span className="gold">Reaching every shore.</span>
                </>
              }
            />
            <p className="sec-lead light rv">
              {company.goal} Next, we plan to open {hubs.length - 1} training hubs across six continents.
            </p>
            <div className="map-frame rv">
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />
              <WorldMap />
            </div>
            <ol className="timeline">
              {roadmap.map((r, i) => (
                <li key={r.year} className={`era rv ${r.now ? 'now' : ''}`} style={{ ['--d' as string]: `${i * 0.07}s` }}>
                  <span className="era-v">{r.era}</span>
                  <div>
                    <span className="era-year">{r.year}</span>
                    <h4>{r.title}</h4>
                    <p>{r.text}</p>
                    {r.now && <span className="era-now">今 · Now</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================================ PEOPLE ================================ */}
        <section id="people" className="sec washi people">
          <div className="wrap">
            <Heading
              jp="仲間"
              en="Our people"
              title={
                <>
                  The hands that <span className="shu">craft</span> Nijiros.
                </>
              }
            />
            <p className="sec-lead rv">A Tokyo-born team of instructors, researchers, engineers and designers. Hover or tap a card to turn it over.</p>
            <div className="people-grid">
              {team.map((m, i) => (
                <div key={m.name} className="rv" style={{ ['--d' as string]: `${(i % 3) * 0.08}s` }}>
                  <FlipCard
                    className={m.hiring ? 'is-hiring' : ''}
                    front={
                      <div className="shikishi">
                        {m.hiring && <span className="hire-stamp">採用</span>}
                        <span className="sk-no">{KANJI_NUM[i]}</span>
                        <div className="sk-enso">
                          <span className={`sk-name ${sealName(m.jp).length > 2 ? 'long' : ''}`}>{sealName(m.jp)}</span>
                        </div>
                        <h3>{m.name}</h3>
                        <span className="sk-jp">{m.jp}</span>
                        <span className="sk-role">{m.role}</span>
                        {m.hiring && (
                          <BookCall className="btn btn-shu btn-sm sk-btn">
                            <span className="btn-jp">予約</span> Book a call
                          </BookCall>
                        )}
                      </div>
                    }
                    back={
                      <div className="sk-back">
                        <span className="sk-role light">{m.role}</span>
                        <h3>{m.name}</h3>
                        <span className="sk-jp light">{m.jp}</span>
                        <p>{m.bio}</p>
                        {m.hiring ? (
                          <BookCall className="btn btn-shu btn-sm">
                            <span className="btn-jp">予約</span> Book a {meeting.length} call with {m.name.split(' ')[0]}
                          </BookCall>
                        ) : (
                          <span className="sk-place">東京 · Tokyo</span>
                        )}
                      </div>
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================= JOIN ================================= */}
        <section id="join" className="sec sumi join">
          <div className="wrap join-grid">
            <div className="join-copy">
              <Heading
                light
                jp="採用"
                en="Careers"
                title={
                  <>
                    Join the founding team. <span className="gold">Teach the world AI.</span>
                  </>
                }
              />
              <ul className="perks rv">
                {perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="invite rv">
                <span className="invite-v" aria-hidden>
                  招待状
                </span>
                <div className="invite-body">
                  <span className="invite-kicker">An invitation · {meeting.length}</span>
                  <strong>Meet {meeting.host}</strong>
                  <span className="invite-jp">{meeting.hostJp} · 採用担当</span>
                  <p>Our hiring manager would love to hear your story. Talk roles, culture and growth. No cover letter needed.</p>
                  <BookCall className="btn btn-shu">
                    <span className="btn-jp">予約</span> Book a call
                  </BookCall>
                </div>
                <span className="invite-seal">VN</span>
              </div>
            </div>
            <div className="jobs rv" style={{ ['--d' as string]: '.1s' }}>
              <span className="jobs-head">募集中 · Open roles</span>
              {roles.map((r, i) => (
                <BookCall key={r.title} className="job">
                  <span className="job-n">{KANJI_NUM[i]}</span>
                  <span className="job-main">
                    <strong>{r.title}</strong>
                    <span>
                      {r.team} · {r.place}
                    </span>
                  </span>
                  <span className="job-go">
                    <Icon name="arrow" size={18} />
                  </span>
                </BookCall>
              ))}
            </div>
          </div>
        </section>

        {/* ================================= FAQ ================================= */}
        <section className="sec washi faq">
          <div className="wrap faq-grid">
            <div className="faq-side">
              <Heading jp="問答" en="Questions" title="Questions, answered." />
              <p className="sec-lead rv">Still curious? Talk to a person on our team.</p>
              <div className="rv">
                <BookCall className="btn btn-sumi" />
              </div>
            </div>
            <div className="faq-list rv">
              {faqs.map((f, i) => (
                <details key={f.q} className="qa" open={i === 0}>
                  <summary>
                    <span className="qa-mark">問</span>
                    <span className="qa-q">{f.q}</span>
                    <span className="qa-toggle" aria-hidden />
                  </summary>
                  <div className="qa-a">
                    <span className="qa-mark gold">答</span>
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* =============================== CONTACT =============================== */}
        <section id="contact" className="sec washi-deep contact">
          <div className="wrap contact-grid">
            <div className="contact-info">
              <Heading jp="お問い合わせ" en="Contact" title="Let’s begin a conversation." />
              <p className="sec-lead rv">Tell us about your team or organization, or how you would like to partner. We reply within one business day, in your language.</p>
              <ul className="info rv">
                <li>
                  <span className="info-jp">メール</span>
                  <a href={`mailto:${company.email}`} data-cursor="送る Email">
                    {company.email}
                  </a>
                </li>
                <li>
                  <span className="info-jp">電話</span>
                  <a href={`tel:${company.phoneHref}`} data-cursor="電話 Call">
                    {company.phone}
                  </a>
                </li>
                <li>
                  <span className="info-jp">本社</span>
                  <span>{company.address}</span>
                </li>
              </ul>
            </div>
            <div className="form-card rv" style={{ ['--d' as string]: '.1s' }}>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* ================================= CTA ================================= */}
        <section className="cta">
          <div className="cta-enso" aria-hidden />
          <div className="wrap cta-inner rv">
            <span className="cta-brush">さあ、始めよう。</span>
            <h2>The future belongs to people who know AI. Begin today.</h2>
            <div className="cta-btns">
              <Magnetic>
                <BookCall className="btn btn-shu btn-lg">
                  <span className="btn-jp">予約</span> Book a call
                </BookCall>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn btn-line-light btn-lg">
                  Become a partner <Icon name="arrow" size={18} />
                </a>
              </Magnetic>
            </div>
          </div>
        </section>
      </main>

      {/* ================================ FOOTER ================================ */}
      <footer className="footer">
        <div className="footer-wave" aria-hidden />
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <Logo uid="foot" />
              <p className="foot-jp">{company.jpTagline}</p>
              <p>{company.tagline}</p>
            </div>
            <div className="foot-cols">
              <div>
                <h5>会社 · Company</h5>
                <a href="#philosophy">Philosophy</a>
                <a href="#people">Team</a>
                <a href="#join">Careers</a>
                <a href="#world">Global</a>
              </div>
              <div>
                <h5>講座 · Programs</h5>
                {products.slice(0, 4).map((p) => (
                  <a key={p.name} href="#arts">
                    {p.name}
                  </a>
                ))}
              </div>
              <div>
                <h5>お問い合わせ · Contact</h5>
                <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <span>{company.address}</span>
              </div>
            </div>
          </div>
          <div className="foot-word" aria-hidden>
            NIJIROS
            <Hanko size={92} uid="big" rough={1} />
          </div>
          <div className="foot-bottom">
            <span>© {company.founded} 株式会社Nijiros · Made in Tokyo, Japan</span>
            <a href="#top">上へ · Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
