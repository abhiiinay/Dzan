// =====================================================================
//  dzan consultants: SERVICES PAGE ("What we do")
//  5 parts:
//    1 Heading (compact dark opening, same as Journal) · 2 Service cards · 3 Our process (4 phases, 16 stages)
//    4 FAQ · 5 Call to action ("Have a plot and an idea?")
//  Content lists are at the top; search "SECTION" to jump to each part.
//  Each service has an id, so other pages can link straight to it,
//  e.g. /services#interior (the Home page service cards do this).
// =====================================================================

import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import SectionLabel from '../components/SectionLabel';
import ContactCTA from '../components/ContactCTA';
import FAQ from '../components/FAQ';
import { servicesFaqs } from '../data/faqs';
import { ArrowLong } from '../components/Icons';
import Seo from '../components/Seo';

/* ---------------------------------------------------------------------
   CONTENT
   --------------------------------------------------------------------- */

const hero = {
  title: 'What we',
  accent: 'do',
  intro: 'Architecture, interiors, structural design and landscape, from one studio in Calicut.',
};

// The studio still needs to confirm the final list and what each service includes.
// To add Furniture / Product, copy one block below and give it a new id, number and image.
const services = [
  {
    id: 'architecture',
    num: '01',
    title: 'Architecture',
    text: 'Homes, hospitality and commercial buildings, designed for the site, the climate and the way you live, from the first site study to handover.',
    includes: ['Site study and brief', 'Concept design and 3D views', 'Working drawings and local approval', 'Site visits through construction'],
    img: '/images/services/architecture.jpg',
    alt: 'White house with deep terraces over a pool',
  },
  {
    id: 'interior',
    num: '02',
    title: 'Interior',
    text: 'Rooms, joinery, materials and lighting, planned together with the architecture so the inside and the outside feel like one place.',
    includes: ['Space planning and furniture layout', 'Custom joinery and furniture', 'Materials, finishes and lighting', 'Styling and final handover'],
    img: '/images/services/interior.jpg',
    alt: 'Living room with a long clerestory window and a timber floor',
  },
  {
    id: 'structural',
    num: '03',
    title: 'Structural design',
    text: 'Structure designed in-house, so the form and the frame are worked out together and the building is safe, efficient and easy to build.',
    includes: ['Structural concept with the architecture', 'Foundation, column and slab design', 'Structural drawings and calculations', 'Site checks at key stages'],
    img: '/images/services/structural.jpg',
    alt: 'Steel and timber stair beside full-height glazing',
  },
  {
    id: 'landscape',
    num: '04',
    title: 'Landscape',
    text: 'Courtyards, gardens and outdoor rooms that suit Kerala’s rain and sun, and tie the house to its plot.',
    includes: ['Courtyard and garden layouts', 'Planting suited to the climate', 'Paving, water and outdoor lighting', 'Rainwater and drainage planning'],
    img: '/images/services/landscape.jpg',
    alt: 'Garden with palms and a pool beside a white house with a verandah',
  },
];

const PROJECTS_LINK = '/projects';

// The 4 phases and 16 stages every project goes through (the same stages each
// project detail page will use for its journey timeline).
const phases = [
  {
    num: '01',
    title: 'Planning',
    summary: 'Getting to know you, your plot and its climate.',
    stages: [
      { num: '01', name: 'First visit', note: 'We walk the plot together.' },
      { num: '02', name: 'The brief', note: 'Your needs, budget and lifestyle.' },
      { num: '03', name: 'Site study', note: 'Sun, rain, wind and views.' },
    ],
  },
  {
    num: '02',
    title: 'Design',
    summary: 'From the first sketches to approved drawings.',
    stages: [
      { num: '04', name: 'Concept', note: 'First sketches and models.' },
      { num: '05', name: 'Development', note: 'Plans, sections and 3D views.' },
      { num: '06', name: 'Approval', note: 'You sign off the final design.' },
      { num: '07', name: 'Drawings and permit', note: 'Detailed drawings and local approval.' },
    ],
  },
  {
    num: '03',
    title: 'Construction',
    summary: 'On site with you, from the foundation to the finishes.',
    stages: [
      { num: '08', name: 'Builder', note: 'Rates compared, contractor chosen.' },
      { num: '09', name: 'Foundation', note: 'Clearing, marking and footings.' },
      { num: '10', name: 'Structure', note: 'Columns, beams and slabs.' },
      { num: '11', name: 'Walls and roof', note: 'Masonry, openings and roofing.' },
      { num: '12', name: 'Services', note: 'Electrical, plumbing and lighting.' },
      { num: '13', name: 'Finishing', note: 'Plaster, flooring, joinery and paint.' },
    ],
  },
  {
    num: '04',
    title: 'Handover',
    summary: 'Every room checked, then the keys are yours.',
    stages: [
      { num: '14', name: 'Final checks', note: 'Every room inspected and fixed.' },
      { num: '15', name: 'Handover', note: 'Keys in hand, final photos taken.' },
      { num: '16', name: 'Moved in', note: 'Your family settles into the new home.' },
    ],
  },
];

/* ---------------------------------------------------------------------
   THE PAGE
   --------------------------------------------------------------------- */

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Architecture, interior design, structural design and landscape from one studio in Calicut. See how a project runs, stage by stage, from first visit to handover." />
      {/* =============================================================
          SECTION 1 · HEADING (HERO)
          ============================================================= */}
      <PageIntro
        active="/services"
        crumb="Services"
        title={hero.title}
        accent={hero.accent}
        intro={hero.intro}
      />

      <main>
        {/* =============================================================
            SECTION 2 · SERVICE CARDS
            ============================================================= */}
        <section className="svc">
          <div className="container">
            <div className="section-head svc__head">
              <div className="section-head__title">
                <SectionLabel num="01">Our services</SectionLabel>
                <h2 className="h2">
                  One studio, <span className="accent">four disciplines</span>
                </h2>
              </div>
              <p className="lead">
                Choose one service or bring us in for the whole project. Every discipline is handled by the same team.
              </p>
            </div>

            <nav className="svc__index" aria-label="Services on this page">
              {services.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  <span>{s.num}</span>
                  {s.title}
                </a>
              ))}
            </nav>

            <div className="svc__list">
              {services.map((s, i) => (
                <article key={s.id} id={s.id} className={`svc-card${i % 2 === 1 ? ' svc-card--flip' : ''}`}>
                  <div className="svc-card__media">
                    <img src={s.img} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} />
                  </div>
                  <div className="svc-card__body">
                    <span className="svc-card__num">{s.num}</span>
                    <h3 className="svc-card__title">{s.title}</h3>
                    <p className="svc-card__text">{s.text}</p>
                    <div>
                      <span className="svc-card__label">What’s included</span>
                      <ul className="svc-card__list">
                        {s.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <Link to={PROJECTS_LINK} className="link-arrow">
                      See projects <ArrowLong />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 3 · OUR PROCESS
            ============================================================= */}
        <section id="process" className="section section--dark on-dark">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="02">Our process</SectionLabel>
                <h2 className="h2">
                  From first visit <span className="accent">to moving in</span>
                </h2>
              </div>
              <p className="lead">
                Every project moves through four phases and sixteen stages, from the first site visit to the day you
                move in.
              </p>
            </div>

            <p className="swipe-hint" aria-hidden="true">
              Swipe to see all four phases <ArrowLong width={22} />
            </p>

            <ol className="phases">
              {phases.map((phase) => (
                <li key={phase.num} className="phase">
                  <span className="phase__num">{phase.num}</span>
                  <h3 className="phase__title">{phase.title}</h3>
                  <p className="phase__summary">{phase.summary}</p>
                  <ol className="phase__stages">
                    {phase.stages.map((stage) => (
                      <li key={stage.num}>
                        <span className="stage__num">{stage.num}</span>
                        <span className="stage__name">{stage.name}</span>
                        <span className="stage__note">{stage.note}</span>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · FAQ (shared: components/FAQ.jsx)
            ============================================================= */}
        <FAQ num="03" title="Questions" accent="about our services" items={servicesFaqs} />

        {/* =============================================================
            SECTION 5 · CALL TO ACTION (shared: components/ContactCTA.jsx)
            ============================================================= */}
        <ContactCTA num="04" title="Have a plot and" accent="an idea?" image="/images/services/landscape.jpg" />
      </main>
    </>
  );
}