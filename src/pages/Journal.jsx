// =====================================================================
//  dzan consultants: JOURNAL (BLOG) LIST PAGE  (linked from the footer)
//    1 Heading "Journal"
//    2 Filter by type: All, Articles, Sketches, Site updates
//    3 Posts in a grid, newest first, with a "Load more" button
//    4 Call to action "Have a project in mind? Let's talk."
//  Posts live in src/data/posts.js.
// =====================================================================

import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import PostCard from '../components/PostCard';
import ContactCTA from '../components/ContactCTA';
import posts, { postTypes } from '../data/posts';
import Seo from '../components/Seo';

const PAGE_SIZE = 6; // posts shown at first, and added by each "Load more"

export default function Journal() {
  const [filter, setFilter] = useState('all');
  const [shown, setShown] = useState(PAGE_SIZE);

  const filtered = filter === 'all' ? posts : posts.filter((p) => p.type === filter);
  const visible = filtered.slice(0, shown);
  const countFor = (value) => (value === 'all' ? posts.length : posts.filter((p) => p.type === value).length);

  const chooseFilter = (value) => {
    setFilter(value);
    setShown(PAGE_SIZE);
  };

  return (
    <>
      <Seo title="Journal" description="Site diaries, design notes and stories from dzan consultants’ projects across Kerala." />
      {/* =============================================================
          SECTION 1 · HEADING
          ============================================================= */}
      <PageIntro
        crumb="Journal"
        title="Journal"
        accent="& site diary"
        intro="Articles, sketches and updates from our sites, newest first."
      />

      <main>
        {/* =============================================================
            SECTION 2–3 · FILTER + POSTS
            ============================================================= */}
        <section className="section journal-page">
          <div className="container">
            <div className="journal-filter" role="group" aria-label="Filter posts by type">
              {postTypes.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  className={`journal-filter__btn${filter === t.value ? ' is-active' : ''}`}
                  aria-pressed={filter === t.value}
                  onClick={() => chooseFilter(t.value)}
                >
                  {t.label}
                  <span>{countFor(t.value)}</span>
                </button>
              ))}
            </div>

            {visible.length ? (
              <div className="post-grid">
                {visible.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <p className="lead">No posts here yet.</p>
            )}

            <div className="journal-more">
              <span className="journal-more__count" aria-live="polite">
                Showing {visible.length} of {filtered.length}
              </span>
              {visible.length < filtered.length && (
                <button type="button" className="btn btn--outline-dark btn--lg" onClick={() => setShown((n) => n + PAGE_SIZE)}>
                  Load more
                </button>
              )}
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · CALL TO ACTION
            ============================================================= */}
        <ContactCTA num="02" image="/images/journal/site-masonry.jpg" />
      </main>
    </>
  );
}
