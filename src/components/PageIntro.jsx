import { Link } from 'react-router-dom';
import Header from './Header';

// A compact dark opening for utility pages (Journal, FAQ): header, breadcrumb,
// heading and one intro line. Content-heavy pages use the full-screen photo hero instead.
//   active – the menu item to underline (none for footer-only pages)
//   crumb  – the page name in the breadcrumb
export default function PageIntro({ active = null, crumb, title, accent, intro }) {
  return (
    <section id="top" className="page-intro on-dark">
      <Header overlay active={active} />
      <div className="container page-intro__inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="page-intro__title">
          {title} {accent && <span className="accent">{accent}</span>}
        </h1>
        {intro && <p className="page-intro__text">{intro}</p>}
      </div>
    </section>
  );
}
