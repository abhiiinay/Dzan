// =====================================================================
//  dzan consultants: ABOUT PAGE
//  6 sections, as in the brief:
//    1 Heading (compact dark opening, same as Journal) · 2 Studio story · 3 Founder · 4 Milestones · 5 Stats · 6 Call to action
//  (Services are covered on Home and on the Services page, so they are not repeated here.)
//  Content lists are at the top; search "SECTION" to jump to each part.
//  Items in [square brackets] are placeholders for the studio's real content.
// =====================================================================

import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import SectionLabel from '../components/SectionLabel';
import ContactCTA from '../components/ContactCTA';
import { ArrowLong, LogoMark, QuoteMark, SocialIcon } from '../components/Icons';
import Seo from '../components/Seo';

/* ---------------------------------------------------------------------
   CONTENT
   --------------------------------------------------------------------- */

const hero = {
  title: 'About',
  accent: 'the studio',
  intro: 'An architecture, interior and structural design studio in Calicut, working across Kerala.',
};

const story = {
  statement: 'Founded in Calicut, dzan consultants brings architecture, interiors and structural design under one roof.',
  paragraphs: [
    '[How the studio began: who founded it, when and why. Two or three sentences, ideally in the founders’ own words.]',
    '[What the studio stands for: the beliefs that shape every project, from how a house meets the monsoon to how the team works with each family.]',
  ],
  facts: [
    { label: 'Founded', value: '[Year]' },
    { label: 'Studio', value: 'Calicut, Kerala' },
    { label: 'Disciplines', value: 'Architecture · Interior · Structural' },
  ],
  wideImage: { src: '/images/about/studio-drawings.jpg', alt: 'Architect drawing plans by hand at a desk' },
  archImage: { src: '/images/about/studio-lounge.jpg', alt: 'Light-filled studio lounge with tall arched windows' },
};

// Add the photo path (e.g. '/images/team/founder.jpg') when the studio sends a portrait.
const founder = {
  name: '[Founder name]',
  role: 'Founder · [Role, e.g. Principal architect]',
  quote: '[A short line from the founder about how they approach design, in their own words.]',
  bio: [
    '[Where they trained and how they started the studio. Two or three lines.]',
    '[Years of experience, the kind of projects they lead and how they work with each client.]',
  ],
  facts: [
    { label: 'Qualification', value: '[Degree, institution]' },
    { label: 'Experience', value: '[00] years' },
  ],
  photo: null,
  linkedin: '#',
};

// Key moments in the studio's history, oldest first. Add or remove items freely;
// the last one is highlighted as "now".
const milestones = [
  { year: '[Year]', title: 'Studio founded', text: '[Where and how the studio started, in one line.]' },
  { year: '[Year]', title: 'First home handed over', text: '[The first completed project and where it is.]' },
  { year: '[Year]', title: '[Milestone]', text: '[e.g. a new discipline, a first hospitality project or a larger studio.]' },
  { year: '[Year]', title: '[Milestone]', text: '[e.g. a first award, a publication or the team growing.]' },
  { year: 'Today', title: 'Working across Kerala', text: 'Homes, hospitality and interiors from Kasaragod to Kochi.' },
];

// Replace 00 with the studio's confirmed figures.
const stats = [
  { value: '00', label: 'Years of practice' },
  { value: '00', suffix: '+', label: 'Projects completed' },
  { value: '00', label: 'Cities and towns' },
  { value: '00', label: 'Team members' },
];

/* ---------------------------------------------------------------------
   THE PAGE
   --------------------------------------------------------------------- */

export default function About() {
  return (
    <>
      <Seo title="About the studio" description="The story of dzan consultants, an architecture, interior and structural design studio based in Calicut and working across Kerala." />
      {/* =============================================================
          SECTION 1 · HERO
          ============================================================= */}
      <PageIntro
        active="/about"
        crumb="About"
        title={hero.title}
        accent={hero.accent}
        intro={hero.intro}
      />

      <main>
        {/* =============================================================
            SECTION 2 · STUDIO STORY
            ============================================================= */}
        <section className="story">
          <div className="container">
            <div className="story__grid">
              <div className="story__head">
                <SectionLabel num="01">Our story</SectionLabel>
                <h2 className="h2">
                  How it <span className="accent">began</span>
                </h2>
              </div>
              <div className="story__body">
                <p className="story__statement">{story.statement}</p>
                {story.paragraphs.map((text) => (
                  <p key={text} className="story__text">{text}</p>
                ))}
                <dl className="story__facts">
                  {story.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="story__images">
              <div className="story__img-wide">
                <img src={story.wideImage.src} alt={story.wideImage.alt} loading="lazy" />
              </div>
              <div className="story__img-arch">
                <img src={story.archImage.src} alt={story.archImage.alt} loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 3 · FOUNDER
            ============================================================= */}
        <section id="founder" className="section section--dark on-dark">
          <div className="container">
            <div className="founder-feature">
              <div className="founder__photo">
                {founder.photo ? (
                  <img src={founder.photo} alt={`Portrait of ${founder.name}`} loading="lazy" />
                ) : (
                  <div className="founder__placeholder">
                    <LogoMark className="founder__placeholder-mark" />
                    <span>[Founder photo]</span>
                  </div>
                )}
              </div>

              <div className="founder-feature__body">
                <SectionLabel num="02">Founder</SectionLabel>
                <QuoteMark />
                <p className="founder__quote">{founder.quote}</p>

                <div className="founder__head">
                  <div>
                    <h2 className="founder__name">{founder.name}</h2>
                    <span className="founder__role">{founder.role}</span>
                  </div>
                  {founder.linkedin && (
                    <a href={founder.linkedin} className="icon-link" aria-label={`${founder.name} on LinkedIn`}>
                      <SocialIcon name="linkedin" />
                    </a>
                  )}
                </div>

                {founder.bio.map((text) => (
                  <p key={text} className="founder__bio">{text}</p>
                ))}

                <dl className="founder__facts">
                  {founder.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="founders__more">
              <p>Our architects, interior designers and engineers work alongside the founder on every project.</p>
              <Link to="/team" className="btn btn--outline-teal btn--lg">
                Meet the team <ArrowLong />
              </Link>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · MILESTONES
            ============================================================= */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="03">Our journey</SectionLabel>
                <h2 className="h2">
                  Milestones <span className="accent">so far</span>
                </h2>
              </div>
              <p className="lead">Key moments since the studio opened in Calicut.</p>
            </div>

            <ol className="journey">
              {milestones.map((m, i) => (
                <li key={i} className={`journey__item${i === milestones.length - 1 ? ' journey__item--now' : ''}`}>
                  <span className="journey__year">{m.year}</span>
                  <span className="journey__track" aria-hidden="true">
                    <span className="journey__dot" />
                    <span className="journey__line" />
                  </span>
                  <span className="journey__title">{m.title}</span>
                  <span className="journey__text">{m.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =============================================================
            SECTION 5 · STATS
            ============================================================= */}
        <section className="section section--teal on-dark">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="04">In numbers</SectionLabel>
                <h2 className="h2">
                  The studio <span className="accent">in numbers</span>
                </h2>
              </div>
            </div>
            <div className="stats-row">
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
        </section>

        {/* =============================================================
            SECTION 6 · CALL TO ACTION (shared: components/ContactCTA.jsx)
            ============================================================= */}
        <ContactCTA num="05" image="/images/about/studio-space.jpg" />
      </main>
    </>
  );
}