// =====================================================================
//  dzan consultants: PROJECTS PAGE
//    1 Project list: every project with image, name, typology and location,
//      each linking to its own detail page (filter by typology on the left,
//      by status Completed / Ongoing on the right)
//    2 Call to action "Have a project in mind? Let's talk."
//  Projects live in src/data/projects.js.
// =====================================================================

import { useEffect, useRef, useState } from 'react';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import ContactCTA from '../components/ContactCTA';
import projects, { projectStatus, projectStatuses, projectTypes } from '../data/projects';
import Seo from '../components/Seo';

// Status filter as a dropdown: closes on outside click or Escape
function StatusDropdown({ value, onChange, options, countFor }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="status-dd" ref={ref}>
      <button
        type="button"
        className={`status-dd__btn${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="status-dd__label">Status</span>
        <span className="status-dd__value">{value}</span>
        <svg className="status-dd__chev" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="status-dd__menu" role="listbox" aria-label="Filter projects by status">
          {options.map((opt) => (
            <li key={opt} role="option" aria-selected={value === opt}>
              <button
                type="button"
                className={`status-dd__opt${value === opt ? ' is-active' : ''}`}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              >
                {opt}
                <span>{countFor(opt)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [status, setStatus] = useState('All');
  const matchType = (p, type) => type === 'All' || p.type === type;
  const matchStatus = (p, st) => st === 'All' || projectStatus(p) === st;
  const shown = projects.filter((p) => matchType(p, filter) && matchStatus(p, status));
  // Each filter's counts respect the other filter, so the numbers always add up
  const countFor = (type) => projects.filter((p) => matchType(p, type) && matchStatus(p, status)).length;
  const countForStatus = (st) => projects.filter((p) => matchType(p, filter) && matchStatus(p, st)).length;

  return (
    <>
      <Seo title="Projects" description="Homes, hospitality and interiors by dzan consultants across Kerala. Follow each project from the first site visit to the day the family moved in." />
      {/* =============================================================
          SECTION 1 · HEADING
          ============================================================= */}
      <PageIntro
        active="/projects"
        crumb="Projects"
        title="Our"
        accent="work"
        intro="Homes, hospitality and interiors across Kerala. Open a project to follow it from the first site visit to the day the family moved in."
      />

      <main>
        {/* =============================================================
            SECTION 1 · PROJECT LIST
            ============================================================= */}
        <section className="section section--dark on-dark projects-page">
          <div className="container">
            <div className="projects-filters">
              <div className="journal-filter journal-filter--dark" role="group" aria-label="Filter projects by type">
                {projectTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`journal-filter__btn${filter === type ? ' is-active' : ''}`}
                    aria-pressed={filter === type}
                    onClick={() => setFilter(type)}
                  >
                    {type}
                    <span>{countFor(type)}</span>
                  </button>
                ))}
              </div>

              <StatusDropdown value={status} onChange={setStatus} options={projectStatuses} countFor={countForStatus} />
            </div>

            <div className="projects-list">
              {shown.map((p, i) => (
                <ProjectCard key={p.slug} project={p} num={String(i + 1).padStart(2, '0')} />
              ))}
              {shown.length === 0 && <p className="projects-empty">No projects match these filters yet.</p>}
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 2 · CALL TO ACTION
            ============================================================= */}
        <ContactCTA num="02" image="/images/hero/white-terrace-villa.jpg" />
      </main>
    </>
  );
}