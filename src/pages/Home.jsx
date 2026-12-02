// =====================================================================
//  dzan consultants: HOME PAGE
//  Everything on the home page is in this one file:
//    1. Content (text, images, numbers) ........ edit these lists
//    2. The page itself, section by section .... search "SECTION" to jump
//  Shared across pages: Header, Footer, SectionLabel, ContactCTA, Icons
//  (src/components) and contact details / menu links (src/data/site.js).
//  Items in [square brackets] are placeholders for the studio's real content.
// =====================================================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import SectionLabel from '../components/SectionLabel';
import ContactCTA from '../components/ContactCTA';
import { ArrowLeft, ArrowLong, ArrowRight, LogoMark, QuoteMark } from '../components/Icons';
import posts, { formatDate, readingTime } from '../data/posts';
import { getProject } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Seo from '../components/Seo';

/* ---------------------------------------------------------------------
   1. CONTENT
   --------------------------------------------------------------------- */

// Hero video: a silent, looping film of the studio's work.
// The file lives in public/assets/videos/house.mp4 (served from /assets/videos/house.mp4).
// The poster is the still shown while the video loads, and to visitors who prefer reduced motion.
const heroVideo = {
  src: '/videos/house.mp4',
  poster: getProject('tree-court-house').hero,
  meta: 'Architecture · Interior · Structural design',
  title: 'Homes shaped by Kerala',
};

// Featured projects on the Home page, in this order, with their place in the layout:
// span = columns out of 12 on desktop, height = image height (px) on desktop,
// offset = extra space above the card for the staggered layout.
const featured = [
  { slug: 'tree-court-house', span: 8, height: 660 },
  { slug: 'timber-screen-house', span: 4, height: 660 },
  { slug: 'clad-block-residence', span: 5, height: 540 },
  { slug: 'marine-drive-apartment', span: 7, height: 540 },
  { slug: 'verandah-homestay', span: 6, height: 600 },
  { slug: 'pool-pavilion-house', span: 6, height: 600, offset: 120 },
];

const services = [
  { id: 'architecture', num: '01', title: 'Architecture', text: 'Homes, hospitality and commercial buildings, from site study to handover.', img: '/images/hero/white-terrace-villa.jpg' },
  { id: 'interior', num: '02', title: 'Interior', text: 'Rooms, joinery, materials and lighting, planned with the architecture.', img: '/images/interiors/lounge-clerestory.jpg' },
  { id: 'structural', num: '03', title: 'Structural design', text: 'Structure designed in-house, so form and frame are resolved together.', img: '/images/interiors/stair-glazing.jpg' },
  { id: 'landscape', num: '04', title: 'Landscape', text: 'Courtyards, gardens and outdoor rooms that suit Kerala’s rain and sun.', img: '/images/projects/verandah-homestay.jpg' },
];

// Replace 00 with the studio's confirmed figures.
const stats = [
  { value: '00', suffix: '+', label: 'Projects completed' },
  { value: '00', label: 'Cities and towns' },
  { value: '00', label: 'Years of practice' },
  { value: '0.0', suffix: 'L', label: 'Sq ft built' },
];

// Map positions come from latitude/longitude on the Kerala outline below.
const mapTowns = [
  { name: 'KASARAGOD', x: 150, y: 45, side: 'left' },
  { name: 'KANNUR', x: 187, y: 108, side: 'left' },
  { name: 'MALAPPURAM', x: 257, y: 190, side: 'right' },
  { name: 'PALAKKAD', x: 315, y: 217, side: 'right' },
  { name: 'THRISSUR', x: 271, y: 243, side: 'left' },
  { name: 'KOCHI', x: 277, y: 302, side: 'left' },
];

// How we work: the 4 phases (the same as the Services page and every project's journey)
const steps = [
  { num: '01', title: 'Planning', text: 'We walk the plot together, note your needs, budget and way of life, and study its sun, rain, wind and views.', img: '/images/process/brief-site-visit.jpg', alt: 'Team standing together on a building site' },
  { num: '02', title: 'Design', text: 'First sketches and models, then plans, sections and 3D views, detailed drawings and local approval.', img: '/images/process/concept-sketch.jpg', alt: 'Pencil sketch of a two-storey house' },
  { num: '03', title: 'Construction', text: 'Builder chosen, then foundation, structure, services and finishing, with regular site visits.', img: '/images/process/construction-slab.jpg', alt: 'Workers fixing steel reinforcement for a concrete slab' },
  { num: '04', title: 'Handover', text: 'Every room checked and fixed, then keys in hand, final photos, and the family moves in.', img: '/images/interiors/living-timber-wall.jpg', alt: 'Finished living room with timber wall and white sofa' },
];

// Use { src: '/images/awards/name.png', alt: 'Award name' } once logos are available; null shows a placeholder.
const awardLogos = [null, null, null, null, null, null];
const clientLogos = [null, null, null, null, null];

const testimonials = [
  { img: '/images/clients/client-family.jpg', alt: 'Family of three on the sofa in their living room', quote: '“[A short quote from the family about living in their new home, two or three lines in their own words.]”', name: '[Client name]', role: 'Homeowners · Tree Court House', project: 'Tree Court House · Kozhikode' },
  { img: '/images/clients/client-couple.jpg', alt: 'Couple smiling together on a sofa at home', quote: '“[A short quote about the design process and working with the team, in the client’s own words.]”', name: '[Client name]', role: 'Homeowners · Timber Screen House', project: 'Timber Screen House · Malappuram' },
  { img: '/images/clients/verandah-owner.jpg', alt: 'Smiling man outdoors among trees', quote: '“[A short quote from a hospitality or commercial client about the build and handover.]”', name: '[Client name]', role: 'Owner · Verandah Homestay', project: 'Verandah Homestay · Kannur' },
];


// Journal: the 3 latest posts from src/data/posts.js (newest first)
const [latestPost, secondPost, thirdPost] = posts;

/* ---------------------------------------------------------------------
   Small helpers used only on this page
   --------------------------------------------------------------------- */

const pad = (n) => String(n).padStart(2, '0');

function LogoCells({ logos, placeholder }) {
  return (
    <div className="logo-strip__cells">
      {logos.map((logo, i) => (
        <div key={i} className="logo-cell">
          {logo ? <img src={logo.src} alt={logo.alt} loading="lazy" /> : placeholder}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------
   2. THE PAGE
   --------------------------------------------------------------------- */

export default function Home() {
  // Visitors who prefer reduced motion get the still poster instead of a playing video
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  // Testimonials slider
  const [quote, setQuote] = useState(0);
  const quoteCount = testimonials.length;
  const goQuote = (step) => setQuote((i) => (i + step + quoteCount) % quoteCount);

  const currentQuote = testimonials[quote];

  return (
    <>
      <Seo description="Architecture, interior and structural design studio in Calicut, Kerala. Homes, hospitality and interiors, from the first site visit to handover." />
      {/* =============================================================
          SECTION 1–2 · HERO VIDEO (with the header on top)
          ============================================================= */}
      <section id="top" className="hero">
        {reduceMotion ? (
          <img src={heroVideo.poster} alt="" className="hero__video" />
        ) : (
          <video
            className="hero__video"
            src={heroVideo.src}
            poster={heroVideo.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
        <div className="hero__scrim" aria-hidden="true" />

        <Header overlay active="/" />

        <div className="hero__bottom">
          <div className="hero__caption">
            <span className="hero__meta">{heroVideo.meta}</span>
            <h1 className="hero__title">{heroVideo.title}</h1>
          </div>
        </div>
      </section>

      <main>
        {/* =============================================================
            SECTION 3 · THE STUDIO
            ============================================================= */}
        <section id="about" className="studio">
          <div className="container studio__grid">
            <div className="studio__text">
              <SectionLabel num="01">The studio</SectionLabel>
              <p className="studio__statement">
                We design homes shaped by <span className="accent">Kerala’s</span> light, rain and ground, and stay
                with you to <span className="accent">handover</span>.
              </p>
              <div className="studio__row">
                <p>A Calicut-based studio for architecture, interiors and structural design.</p>
                <Link to="/about" className="btn btn--dark">
                  Know more <ArrowLong width={22} />
                </Link>
              </div>
            </div>

            <div className="studio__media">
              <div className="studio__arch-wrap">
                <div className="studio__arch">
                  <img src="/images/projects/studio-white-house.jpg" alt="White house with large glazed openings beside a pool" loading="lazy" />
                </div>
                <LogoMark className="studio__mark" />
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · FEATURED PROJECTS
            ============================================================= */}
        <section id="work" className="section section--dark on-dark">
          <div className="container">
            <div className="section-head section-head--flush">
              <div className="section-head__title">
                <SectionLabel num="02">Selected work</SectionLabel>
                <h2 className="h2">
                  Featured <span className="accent">projects</span>
                </h2>
              </div>
              <p className="lead">Homes, hospitality and interiors across Kerala. Hover a project to step inside.</p>
            </div>

            <div className="projects__grid">
              {featured.map((f, i) => (
                <ProjectCard
                  key={f.slug}
                  project={getProject(f.slug)}
                  num={String(i + 1).padStart(2, '0')}
                  style={{ '--span': f.span, '--h': `${f.height}px`, '--offset': `${f.offset || 0}px` }}
                />
              ))}
            </div>

            <div className="projects__more">
              <Link to="/projects" className="btn btn--outline-teal btn--lg">
                View all work <ArrowLong />
              </Link>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 5 · SERVICES
            ============================================================= */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="03">Services</SectionLabel>
                <h2 className="h2">
                  What we <span className="accent">do</span>
                </h2>
              </div>
              <div className="section-head__aside">
                <p className="lead">One team for the whole job, from the first drawing to the last fitting.</p>
                <Link to="/services" className="link-arrow">
                  All services <ArrowLong />
                </Link>
              </div>
            </div>

            <div className="services__grid">
              {services.map((s) => (
                <div key={s.num} className="service">
                  <img src={s.img} alt="" loading="lazy" />
                  <div className="service__scrim" aria-hidden="true" />
                  <span className="service__num">{s.num}</span>
                  <div className="service__body">
                    <span className="service__rule" aria-hidden="true" />
                    <h3 className="service__title">{s.title}</h3>
                    <p className="service__text">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 6 · NUMBERS + MAP
            ============================================================= */}
        <section className="section section--teal on-dark">
          <div className="container numbers__grid">
            <div className="numbers__text">
              <div className="section-head__title">
                <SectionLabel num="04">In numbers</SectionLabel>
                <h2 className="h2">
                  Built across <span className="accent">Kerala</span>
                </h2>
                <p className="lead lead--wide">
                  From Kasaragod to Kochi, the districts we work across, with the studio in Kozhikode.
                </p>
              </div>
              <div className="numbers__stats">
                {stats.map((s) => (
                  <div key={s.label} className="stat">
                    <span className="stat__value">
                      {s.value}
                      {s.suffix && <span>{s.suffix}</span>}
                    </span>
                    <span className="stat__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <figure className="numbers__map">
              <svg
                viewBox="0 0 480 490"
                role="img"
                aria-label="Map of Kerala marking Kasaragod, Kannur, Kozhikode, Malappuram, Palakkad, Thrissur and Kochi, with the studio in Kozhikode"
              >
                <path d="M0 70H480M0 170H480M0 270H480M0 370H480M100 0V490M200 0V490M300 0V490M400 0V490" stroke="rgba(243,242,238,.07)" />
                <path
                  d="M136 17 L148 45 L160 75 L185 108 L205 135 L227 170 L238 205 L253 240 L265 275 L275 302 L283 345 L300 395 L320 420 L342 447 L360 467 L375 455 L370 415 L375 365 L365 335 L380 295 L370 265 L345 235 L342 215 L345 195 L320 170 L295 150 L280 125 L255 110 L240 100 L220 80 L195 50 L165 25 Z"
                  fill="rgba(132,172,175,.12)"
                  stroke="#84ACAF"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <text x="60" y="400" fill="#A9C3C4" fontSize="18">Arabian Sea</text>
                <g fill="#F3F2EE" fontSize="12" letterSpacing="1.6">
                  {mapTowns.map((t) => (
                    <g key={t.name}>
                      <circle cx={t.x} cy={t.y} r="4.5" />
                      <text x={t.side === 'left' ? t.x - 14 : t.x + 12} y={t.y + 4} textAnchor={t.side === 'left' ? 'end' : 'start'}>
                        {t.name}
                      </text>
                    </g>
                  ))}
                  <circle cx="228" cy="170" r="6" fill="#84ACAF" />
                  <circle cx="228" cy="170" r="15" fill="none" stroke="#84ACAF" />
                  <circle cx="228" cy="170" r="24" fill="none" stroke="#84ACAF" strokeOpacity=".4" />
                  <text x="198" y="174" textAnchor="end" fill="#84ACAF">KOZHIKODE · STUDIO</text>
                </g>
                <path d="M440 60V24M434 32l6-8 6 8" stroke="#A9C3C4" fill="none" />
                <text x="440" y="78" fill="#A9C3C4" fontSize="11" textAnchor="middle">N</text>
              </svg>
              <figcaption>Where we work. Studio in Kozhikode (Calicut).</figcaption>
            </figure>
          </div>
        </section>

        {/* =============================================================
            SECTION 7 · PROCESS
            ============================================================= */}
        <section id="process" className="section section--process">
          <div className="container">
            <div className="section-head section-head--lg">
              <div className="section-head__title">
                <SectionLabel num="05">How we work</SectionLabel>
                <h2 className="h2">
                  From brief to <span className="accent">handover</span>
                </h2>
              </div>
              <Link to="/services#process" className="link-arrow">
                See the full process <ArrowLong />
              </Link>
            </div>

            <ol className="steps">
              {steps.map((step) => (
                <li key={step.num} className="step">
                  <div className="step__head">
                    <span className="step__num">{step.num}</span>
                    <span className="step__line" aria-hidden="true" />
                    <span className="step__dot" aria-hidden="true" />
                  </div>
                  <div className="step__media">
                    <img src={step.img} alt={step.alt} loading="lazy" />
                  </div>
                  <span className="step__title">{step.title}</span>
                  <span className="step__text">{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =============================================================
            SECTION 8 · AWARDS & PUBLICATIONS  (show only once there are some)
            ============================================================= */}
        <section className="awards">
          <div className="container">
            <div className="logo-strip">
              <div className="logo-strip__intro">
                <SectionLabel num="06">Recognition</SectionLabel>
                <span className="logo-strip__title">
                  Awards &amp; <span className="accent">publications</span>
                </span>
                <a href="#awards" className="logo-strip__link">
                  View all <ArrowLong width={22} />
                </a>
              </div>
              <LogoCells logos={awardLogos} placeholder="[Logo]" />
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 9 · JOURNAL
            ============================================================= */}
        <section id="journal" className="section section--bone">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="07">Journal</SectionLabel>
                <h2 className="h2">
                  Studio <span className="accent">&amp;</span> site diary
                </h2>
              </div>
              <Link to="/journal" className="link-arrow">
                Read the journal <ArrowLong />
              </Link>
            </div>

            <div className="journal__grid">
              <Link to={`/journal/${latestPost.slug}`} className="post post--feature">
                <div className="post__media">
                  <img src={latestPost.cover} alt={latestPost.coverAlt} loading="lazy" />
                  <span className="pill post__tag">{latestPost.type}</span>
                </div>
                <span className="post__meta">
                  {formatDate(latestPost.date)} · {readingTime(latestPost)} min read
                </span>
                <h3 className="post__title">{latestPost.title}</h3>
                <p className="post__text">{latestPost.summary}</p>
                <span className="post__more">
                  Read more <ArrowLong width={22} />
                </span>
              </Link>

              <div className="journal__side">
                <Link to={`/journal/${secondPost.slug}`} className="post post--small">
                  <div className="post__media">
                    <img src={secondPost.cover} alt={secondPost.coverAlt} loading="lazy" />
                    <span className="pill post__tag">{secondPost.type}</span>
                  </div>
                  <div className="post__body">
                    <span className="post__meta">{formatDate(secondPost.date)}</span>
                    <h3 className="post__title">{secondPost.title}</h3>
                    <p className="post__text">{secondPost.summary}</p>
                  </div>
                </Link>

                <Link to={`/journal/${thirdPost.slug}`} className="post post--row">
                  <div className="post__media">
                    <img src={thirdPost.cover} alt={thirdPost.coverAlt} loading="lazy" />
                  </div>
                  <div className="post__body">
                    <span className="post__meta">
                      {thirdPost.type} · {formatDate(thirdPost.date)}
                    </span>
                    <h3 className="post__title">{thirdPost.title}</h3>
                    <p className="post__text">{thirdPost.summary}</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 10 · TESTIMONIALS + CLIENT LOGOS
            ============================================================= */}
        <section className="section section--testimonials">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="08">Clients</SectionLabel>
                <h2 className="h2">
                  In their <span className="accent">words</span>
                </h2>
              </div>
              <div className="testimonials__controls">
                <span className="counter">
                  {pad(quote + 1)} <span>/ {pad(quoteCount)}</span>
                </span>
                <button type="button" className="circle-btn" aria-label="Previous testimonial" onClick={() => goQuote(-1)}>
                  <ArrowLeft />
                </button>
                <button type="button" className="circle-btn circle-btn--solid" aria-label="Next testimonial" onClick={() => goQuote(1)}>
                  <ArrowRight />
                </button>
              </div>
            </div>

            <div className="testimonial">
              <div className="testimonial__media">
                {testimonials.map((t, i) => (
                  <img key={t.img} src={t.img} alt={i === quote ? t.alt : ''} className={i === quote ? 'is-active' : undefined} loading="lazy" />
                ))}
                <span className="pill testimonial__project">{currentQuote.project}</span>
              </div>

              <div className="testimonial__body" aria-live="polite">
                <QuoteMark />
                <blockquote className="testimonial__quote">{currentQuote.quote}</blockquote>
                <div className="testimonial__person">
                  <img src={currentQuote.img} alt="" className="testimonial__avatar" />
                  <div>
                    <span className="testimonial__name">{currentQuote.name}</span>
                    <span className="testimonial__role">{currentQuote.role}</span>
                  </div>
                </div>
                <div className="testimonial__thumbs">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.img}
                      type="button"
                      className={`thumb${i === quote ? ' is-active' : ''}`}
                      aria-label={`Show testimonial ${i + 1}`}
                      aria-current={i === quote}
                      onClick={() => setQuote(i)}
                    >
                      <img src={t.img} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="clients">
              <div className="logo-strip logo-strip--clients">
                <div className="logo-strip__intro">
                  <span className="label">Clients we’ve worked with</span>
                </div>
                <LogoCells logos={clientLogos} placeholder="[Client logo]" />
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 11 · CALL TO ACTION + ENQUIRY FORM (shared: components/ContactCTA.jsx)
            ============================================================= */}
        <ContactCTA num="09" />
      </main>
    </>
  );
}