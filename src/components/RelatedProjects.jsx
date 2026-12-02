import { useCallback, useEffect, useRef, useState } from 'react';
import SectionLabel from './SectionLabel';
import ProjectCard from './ProjectCard';
import { ArrowLeft, ArrowRight } from './Icons';
import projects from '../data/projects';

// "Other projects" slider shown at the end of a project page, before the call to action.
// Shows every project except the one being viewed (same type first). Scroll or swipe,
// or use the arrows. It also slides on its own every 3 seconds (and loops back to the
// start at the end). Autoplay pauses while the pointer or keyboard focus is on the slider,
// while the section is off-screen, and for people who prefer reduced motion.
// Cards are the same ProjectCard used on the Projects page.
//   currentSlug – the project being viewed (left out of the slider)
//   num         – the section number shown in the label
export default function RelatedProjects({ currentSlug, num }) {
  const AUTOPLAY_MS = 3000;
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const paused = useRef(false);
  const inView = useRef(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  const current = projects.find((p) => p.slug === currentSlug);
  const others = projects
    .filter((p) => p.slug !== currentSlug)
    .sort((a, b) => Number(b.type === current?.type) - Number(a.type === current?.type));

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, others.length]);

  const slide = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.project');
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  // Autoplay: one card every 3 seconds, back to the first card after the last
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const section = sectionRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
    });
    if (section) observer.observe(section);

    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el || paused.current || !inView.current) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else slide(1);
    }, AUTOPLAY_MS);

    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [others.length]);

  const pause = () => {
    paused.current = true;
  };
  const resume = () => {
    paused.current = false;
  };

  if (others.length === 0) return null;

  return (
    <section className="section section--dark on-dark rp" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <SectionLabel num={num}>More work</SectionLabel>
            <h2 className="h2">
              Other <span className="accent">projects</span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">More homes, hospitality and interiors from the studio.</p>
            <div className="rp-nav">
              <button type="button" className="circle-btn circle-btn--light" aria-label="Previous projects" disabled={edge.start} onClick={() => slide(-1)}>
                <ArrowLeft />
              </button>
              <button type="button" className="circle-btn circle-btn--light" aria-label="Next projects" disabled={edge.end} onClick={() => slide(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        <div
          className="rp-track"
          ref={trackRef}
          onScroll={update}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
          onTouchEnd={resume}
        >
          {others.map((p, i) => (
            <ProjectCard key={p.slug} project={p} num={String(i + 1).padStart(2, '0')} style={{ '--h': '420px' }} />
          ))}
        </div>
      </div>
    </section>
  );
}