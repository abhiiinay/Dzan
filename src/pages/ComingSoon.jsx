import { Link, useLocation } from 'react-router-dom';
import Header from '../components/Header';
import { ArrowLong } from '../components/Icons';

// Shown for any address that has no page.
// Each one disappears as soon as its real page is added in App.jsx.
export default function ComingSoon() {
  const { pathname } = useLocation();
  const name = pathname.replace(/^\//, '').replace(/[-/]/g, ' ') || 'This page';

  return (
    <>
      <Header />
      <main className="coming-soon">
        <div className="container coming-soon__inner">
          <span className="label">
            <span className="label__num">··</span>
            <span className="label__line" aria-hidden="true" />
            Coming soon
          </span>
          <h1 className="h2">
            <span className="coming-soon__name">{name}</span> <span className="accent">is on its way</span>
          </h1>
          <p className="lead">We are still putting this page together.</p>
          <Link to="/" className="btn btn--dark">
            Back to home <ArrowLong width={22} />
          </Link>
        </div>
      </main>
    </>
  );
}
