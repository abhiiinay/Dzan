// =====================================================================
//  dzan consultants: PAGE NOT FOUND (404)
//  Shown for any address that has no page, and for a project or journal
//  post that doesn't exist (with its own title, message and button).
// =====================================================================

import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Seo from '../components/Seo';
import SectionLabel from '../components/SectionLabel';
import { ArrowLong, LogoMark } from '../components/Icons';

const quickLinks = [
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

export default function NotFound({
  title = 'Page not found',
  message = 'The page you’re looking for doesn’t exist or has moved. Check the address, or use one of the links below.',
  back = { to: '/projects', label: 'See our projects' },
  active = null,
}) {
  return (
    <>
      <Seo title={title} noindex />
      <Header active={active} />
      <main className="notfound on-dark">
        <LogoMark className="notfound__mark" />
        <div className="container notfound__inner">
          <p className="notfound__code" aria-hidden="true">
            404
          </p>
          <div className="notfound__body">
            <SectionLabel>Error 404</SectionLabel>
            <h1 className="notfound__title">{title}</h1>
            <p className="notfound__text">{message}</p>
            <div className="notfound__actions">
              <Link to="/" className="btn btn--light">
                Back to home <ArrowLong width={22} />
              </Link>
              <Link to={back.to} className="btn btn--outline">
                {back.label}
              </Link>
            </div>
            <nav className="notfound__links" aria-label="Main pages">
              <span>Or go to</span>
              {quickLinks.map((l) => (
                <Link key={l.to} to={l.to}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
