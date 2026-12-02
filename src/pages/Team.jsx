// =====================================================================
//  dzan consultants: TEAM PAGE
//  3 parts, as in the brief:
//    1 Hero ("Meet the team", team group photo) · 2 Team members · 3 Call to action
//  The founder stays on the About page; this page links there.
//  Items in [square brackets] are placeholders for the studio's real content.
// =====================================================================

import { Link } from 'react-router-dom';
import Header from '../components/Header';
import SectionLabel from '../components/SectionLabel';
import ContactCTA from '../components/ContactCTA';
import { ArrowLong, LogoMark } from '../components/Icons';
import { contact } from '../data/site';
import Seo from '../components/Seo';

/* ---------------------------------------------------------------------
   CONTENT
   --------------------------------------------------------------------- */

// Replace the image with the studio's team group photo.
const hero = {
  image: '/images/team/team-hero.jpg',
  alt: 'Bright studio corridor with glass-walled rooms',
  title: 'Meet the team',
  intro: 'The architects, interior designers and engineers behind every dzan project.',
};

// One entry per person. Add a photo path (e.g. '/images/team/anjali.jpg') when portraits arrive;
// until then a placeholder is shown. Add or remove people freely; the grid adjusts.
const members = [
  { name: '[Name]', role: '[Role, e.g. Senior architect]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Architect]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Interior designer]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Structural engineer]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Site engineer]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Draughtsperson]', photo: null },
  { name: '[Name]', role: '[Role, e.g. 3D visualiser]', photo: null },
  { name: '[Name]', role: '[Role, e.g. Office manager]', photo: null },
];

/* ---------------------------------------------------------------------
   THE PAGE
   --------------------------------------------------------------------- */

export default function Team() {
  return (
    <>
      <Seo title="Team" description="Meet the people behind dzan consultants, an architecture, interior and structural design studio in Calicut, Kerala." />
      {/* =============================================================
          SECTION 1 · HERO
          ============================================================= */}
      <section id="top" className="page-hero">
        <img src={hero.image} alt={hero.alt} className="page-hero__img" />
        <div className="hero__scrim" aria-hidden="true" />
        <Header overlay active="/team" />
        <div className="page-hero__content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Team</span>
          </nav>
          <h1 className="hero__title">{hero.title}</h1>
          <p className="page-hero__intro">{hero.intro}</p>
        </div>
      </section>

      <main>
        {/* =============================================================
            SECTION 2 · TEAM MEMBERS
            ============================================================= */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="01">The team</SectionLabel>
                <h2 className="h2">
                  The people <span className="accent">in the studio</span>
                </h2>
              </div>
              <div className="section-head__aside">
                <p className="lead">Working alongside our founder on every project, from the first sketch to handover.</p>
                <Link to="/about#founder" className="link-arrow">
                  Meet the founder <ArrowLong />
                </Link>
              </div>
            </div>

            <ul className="team-grid">
              {members.map((m, i) => (
                <li key={i} className="member">
                  <div className="member__photo">
                    {m.photo ? (
                      <img src={m.photo} alt={`Portrait of ${m.name}`} loading="lazy" />
                    ) : (
                      <div className="member__placeholder">
                        <LogoMark className="member__placeholder-mark" />
                        <span>[Photo]</span>
                      </div>
                    )}
                  </div>
                  <span className="member__name">{m.name}</span>
                  <span className="member__role">{m.role}</span>
                </li>
              ))}
            </ul>

            <div className="team-join">
              <p>
                Want to join us? We are always glad to hear from architects, designers and engineers. Send your
                portfolio to <Link to={contact.emailHref}>{contact.email}</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 3 · CALL TO ACTION (shared: components/ContactCTA.jsx)
            ============================================================= */}
        <ContactCTA num="02" image="/images/team/team-hero.jpg" />
      </main>
    </>
  );
}