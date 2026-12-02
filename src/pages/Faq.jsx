// =====================================================================
//  dzan consultants: FAQ PAGE  (linked from the footer, not the main menu)
//    1 Heading "Frequently asked questions"
//    2 Questions in groups; each opens and closes on tap, one at a time
//    3 Call to action "Still have a question?" with WhatsApp and Call
//  The questions and answers live in src/data/faqs.js (shared with Services and Contact).
// =====================================================================

import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import FaqList from '../components/FaqList';
import ContactCTA from '../components/ContactCTA';
import { faqGroups } from '../data/faqs';
import Seo from '../components/Seo';

export default function Faq() {
  // One open answer across the whole page, starting with the first question
  const [openId, setOpenId] = useState(faqGroups[0].items[0].id);

  return (
    <>
      <Seo title="Frequently asked questions" description="Answers to common questions about working with dzan consultants: fees, timelines, permits, site visits and more." />
      {/* =============================================================
          SECTION 1 · HEADING
          ============================================================= */}
      <PageIntro
        crumb="FAQ"
        title="Frequently asked"
        accent="questions"
        intro="Answers to the questions clients ask most before they get in touch."
      />

      <main>
        {/* =============================================================
            SECTION 2 · QUESTIONS, BY GROUP
            ============================================================= */}
        <section className="section faq-page">
          <div className="container">
            <nav className="svc__index faq-page__index" aria-label="FAQ topics">
              {faqGroups.map((g, i) => (
                <a key={g.id} href={`#${g.id}`}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {g.title}
                </a>
              ))}
            </nav>

            {faqGroups.map((g, i) => (
              <div key={g.id} id={g.id} className="faq-group">
                <div className="faq-group__head">
                  <span className="faq-group__num">{String(i + 1).padStart(2, '0')}</span>
                  <h2 className="faq-group__title">{g.title}</h2>
                  <p className="faq-group__intro">{g.intro}</p>
                </div>
                <div className="faq-group__list">
                  <FaqList items={g.items} openId={openId} onToggle={setOpenId} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =============================================================
            SECTION 3 · CALL TO ACTION
            ============================================================= */}
        <ContactCTA
          title="Still have a"
          accent="question?"
          intro="Ask us directly. Message us on WhatsApp or give us a call."
          showPageLink={false}
          image="/images/about/studio-lounge.jpg"
        />
      </main>
    </>
  );
}
