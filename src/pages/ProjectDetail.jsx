// =====================================================================
//  dzan consultants: PROJECT DETAIL PAGE  (/projects/<slug>)
//    1 Hero: the main project image with the project name
//    2 Quick facts: start, design completed, construction start,
//      completion, total duration (design · construction · finishing), status
//    3 Project journey: 4 phases and 16 stages, each with a date,
//      a short note and photos or drawings
//    4 Materials used: what, where and why
//    5 Client testimonial
//    6 Other projects: a slider of the studio's other work
//    7 Call to action "Planning something similar?"
//  Everything comes from src/data/projects.js, found by the slug in the address.
// =====================================================================

import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import SectionLabel from '../components/SectionLabel';
import ContactCTA from '../components/ContactCTA';
import RelatedProjects from '../components/RelatedProjects';
import { LogoMark, QuoteMark } from '../components/Icons';
import { DEFAULT_MATERIALS, getFacts, getJourney, getProject } from '../data/projects';
import Seo from '../components/Seo';
import NotFound from './NotFound';

// "Feb 2023 – Mar 2023", "Jul 2026 – ongoing" or "Upcoming"
function phaseRange(stages) {
  const first = stages[0];
  const last = stages[stages.length - 1];
  if (!first.date) return 'Upcoming';
  if (stages.length === 1 || first.date === last.date) return first.date;
  return `${first.date} – ${last.date || 'ongoing'}`;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <NotFound
        title="Project not found"
        message="This project may have moved, or the link may be wrong. See all our work on the Projects page."
        back={{ to: '/projects', label: 'All projects' }}
        active="/projects"
      />
    );
  }

  const facts = getFacts(project);
  const journey = getJourney(project);
  const materials = project.materials || DEFAULT_MATERIALS;
  const t = project.testimonial;

  return (
    <>
      <Seo title={`${project.name}, ${project.location.split(',')[0]}`} description={`${project.type} project in ${project.location} by dzan consultants. ${project.summary}`} />
      {/* =============================================================
          SECTION 1 · HERO
          ============================================================= */}
      <section id="top" className="page-hero">
        <img src={project.hero} alt={project.alt} className="page-hero__img" />
        <div className="hero__scrim" aria-hidden="true" />
        <Header overlay active="/projects" />
        <div className="page-hero__content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.name}</span>
          </nav>
          <h1 className="hero__title">{project.name}</h1>
          <p className="page-hero__intro">
            {project.type} · {project.location}
          </p>
        </div>
      </section>

      <main>
        {/* =============================================================
            SECTION 2 · ABOUT THE PROJECT + QUICK FACTS
            ============================================================= */}
        <section className="section pd-intro">
          <div className="container pd-intro__grid">
            <div className="pd-intro__text">
              <SectionLabel num="01">The project</SectionLabel>
              <p className="pd-intro__summary">{project.summary}</p>
              <dl className="pd-intro__meta">
                <div>
                  <dt>Typology</dt>
                  <dd>{project.type}</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{project.location}</dd>
                </div>
              </dl>
            </div>

            <dl className="facts" aria-label="Quick facts">
              {facts.map((f) => (
                <div key={f.label} className={`facts__item${f.label === 'Status' ? ' facts__item--status' : ''}`}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.sub && <span>{f.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* =============================================================
            SECTION 3 · PROJECT JOURNEY
            ============================================================= */}
        <section className="section section--bone pd-journey">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="02">The journey</SectionLabel>
                <h2 className="h2">
                  From first visit <span className="accent">to moving in</span>
                </h2>
              </div>
              <p className="lead">
                {project.status === 'Completed'
                  ? 'Every stage of the project, from the first site visit to the day the family moved in.'
                  : 'Every stage so far. Upcoming stages are shown in grey and will be added as the work goes on.'}
              </p>
            </div>

            {journey.map((phase) => (
              <div key={phase.id} className="pj-phase">
                <div className="pj-phase__head">
                  <span className="pj-phase__num">{phase.num}</span>
                  <div className="pj-phase__text">
                    <div className="pj-phase__titlerow">
                      <h3 className="pj-phase__title">{phase.title}</h3>
                      <span className="pj-phase__range">{phaseRange(phase.stages)}</span>
                    </div>
                    <p className={`pj-phase__summary${phase.stages.every((s) => s.upcoming) ? ' is-upcoming' : ''}`}>
                      {project.phaseNotes?.[phase.id] || phase.summary}
                    </p>
                  </div>
                </div>

                <ol className="pj-stages">
                  {phase.stages.map((s) => (
                    <li key={s.id} className={`pj-stage${s.upcoming ? ' is-upcoming' : ''}`}>
                      <div className="pj-stage__when">
                        <span className="pj-stage__num">{s.num}</span>
                        <span className="pj-stage__date">{s.date || 'Upcoming'}</span>
                      </div>
                      <span className="pj-stage__dot" aria-hidden="true" />
                      <div className="pj-stage__body">
                        <h4 className="pj-stage__name">{s.name}</h4>
                        {s.note && <p className="pj-stage__note">{s.note}</p>}
                        {(s.images.length > 0 || s.placeholder) && (
                          <div className="pj-stage__media">
                            {s.images.map((img) => (
                              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
                            ))}
                            {s.placeholder && (
                              <div className="pj-stage__placeholder">
                                <LogoMark className="pj-stage__placeholder-mark" />
                                <span>[{s.placeholder}]</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · MATERIALS USED
            ============================================================= */}
        <section className="section section--dark on-dark">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="03">Materials</SectionLabel>
                <h2 className="h2">
                  What it is <span className="accent">made of</span>
                </h2>
              </div>
              <p className="lead">The main materials, where each one is used and why it was chosen.</p>
            </div>

            <table className="materials">
              <thead>
                <tr>
                  <th scope="col">Material</th>
                  <th scope="col">Where used</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                {materials.map((m) => (
                  <tr key={m.material}>
                    <th scope="row">{m.material}</th>
                    <td data-label="Where used">{m.where}</td>
                    <td data-label="Why">{m.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* =============================================================
            SECTION 5 · CLIENT TESTIMONIAL
            ============================================================= */}
        {t && (
          <section className="section section--bone pd-testimonial">
            <div className="container pd-testimonial__grid">
              <div className="pd-testimonial__photo">
                {t.photo ? (
                  <img src={t.photo} alt={t.photoAlt || ''} loading="lazy" style={{ objectPosition: t.photoPosition }} />
                ) : (
                  <div className="pd-testimonial__placeholder">
                    <LogoMark className="pd-testimonial__placeholder-mark" />
                    <span>[Client photo]</span>
                  </div>
                )}
              </div>
              <figure className="pd-testimonial__body">
                <SectionLabel num="04">In their words</SectionLabel>
                <QuoteMark />
                <blockquote className="pd-testimonial__quote">{t.quote}</blockquote>
                <figcaption className="pd-testimonial__who">
                  <span className="testimonial__name">{t.name}</span>
                  <span className="testimonial__role">{t.role}</span>
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        {/* =============================================================
            SECTION 6 · OTHER PROJECTS (slider)
            ============================================================= */}
        <RelatedProjects key={project.slug} currentSlug={project.slug} num={t ? '05' : '04'} />

        {/* =============================================================
            SECTION 7 · CALL TO ACTION
            ============================================================= */}
        <ContactCTA num={t ? '06' : '05'} title="Planning something" accent="similar?" image={project.hoverImg} />
      </main>
    </>
  );
}