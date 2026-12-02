import { Link } from 'react-router-dom';
import SectionLabel from './SectionLabel';
import FaqList from './FaqList';
import { ArrowLong } from './Icons';

// A short FAQ section (Services and Contact pages). One answer open at a time.
//   num      – section number in the label
//   title    – heading, first part;  accent – heading, last part (teal)
//   items    – questions, usually picked from src/data/faqs.js
//   moreLink – where "More questions" goes (the FAQ page); pass null to hide it
export default function FAQ({ num, title = 'Questions', accent = 'we hear often', items, moreLink = '/faq' }) {
  return (
    <section className="section section--bone">
      <div className="container faq__grid">
        <div className="faq__head">
          <SectionLabel num={num}>FAQ</SectionLabel>
          <h2 className="h2">
            {title} <span className="accent">{accent}</span>
          </h2>
        </div>

        <div className="faq__list">
          <FaqList items={items} />
          {moreLink && (
            <Link to={moreLink} className="link-arrow faq__more">
              More questions <ArrowLong />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
