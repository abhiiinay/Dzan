// =====================================================================
//  dzan consultants: SINGLE JOURNAL POST  (/journal/<slug>)
//    1 Cover image with the title, date and type
//    2 Text, with photos, sketches or drawings in between
//    3 3 related posts
//    4 Call to action "Have a project in mind? Let's talk."
//  The post itself comes from src/data/posts.js, found by its slug.
// =====================================================================

import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import SectionLabel from '../components/SectionLabel';
import PostCard from '../components/PostCard';
import ContactCTA from '../components/ContactCTA';
import { ArrowLong } from '../components/Icons';
import { formatDate, getPost, getRelatedPosts, readingTime } from '../data/posts';
import Seo from '../components/Seo';
import NotFound from './NotFound';

export default function Post() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) {
    return (
      <NotFound
        title="Post not found"
        message="This post may have moved, or the link may be wrong. See all posts in the journal."
        back={{ to: '/journal', label: 'Back to the journal' }}
      />
    );
  }

  const related = getRelatedPosts(post);

  return (
    <>
      <Seo title={post.title} description={post.summary} />
      {/* =============================================================
          SECTION 1 · COVER
          ============================================================= */}
      <section id="top" className="page-hero post-hero">
        <img src={post.cover} alt={post.coverAlt} className="page-hero__img" />
        <div className="hero__scrim" aria-hidden="true" />
        <Header overlay active={null} />
        <div className="page-hero__content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/journal">Journal</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.type}</span>
          </nav>
          <h1 className="post-hero__title">{post.title}</h1>
          <p className="post-hero__meta">
            <span className="pill post-hero__type">{post.type}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingTime(post)} min read</span>
          </p>
        </div>
      </section>

      <main>
        {/* =============================================================
            SECTION 2 · TEXT
            ============================================================= */}
        <article className="article">
          <div className="container">
            <p className="article__lead">{post.summary}</p>
            <div className="article__body">
              {post.body.map((block, i) => {
                if (block.h) return <h2 key={i}>{block.h}</h2>;
                if (block.quote) return <blockquote key={i} className="article__quote">{block.quote}</blockquote>;
                if (block.list)
                  return (
                    <ul key={i} className="article__list">
                      {block.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                if (block.img)
                  return (
                    <figure key={i} className="article__figure">
                      <img src={block.img} alt={block.alt} loading="lazy" />
                      {block.caption && <figcaption>{block.caption}</figcaption>}
                    </figure>
                  );
                return <p key={i}>{block.p}</p>;
              })}
            </div>

          </div>
        </article>

        {/* =============================================================
            SECTION 3 · RELATED POSTS
            ============================================================= */}
        <section className="section section--bone">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="01">Keep reading</SectionLabel>
                <h2 className="h2">
                  More from <span className="accent">the journal</span>
                </h2>
              </div>
              <Link to="/journal" className="link-arrow">
                All posts <ArrowLong />
              </Link>
            </div>
            <div className="post-grid">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · CALL TO ACTION
            ============================================================= */}
        <ContactCTA num="02" />
      </main>
    </>
  );
}
