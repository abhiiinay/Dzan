import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Elements that fade in on scroll, on every page. Selectors that are not on the
// current page are simply ignored. Heroes (.hero, .page-hero, .page-intro) are left
// alone on purpose: they are the first thing a visitor sees.
//
// Do NOT add elements whose className changes while the page is open (open/closed FAQ
// items, active filter buttons, slider slides): React rewrites their className and
// would remove the reveal classes. Target a static wrapper instead.
const TARGETS = [
  // Shared
  '.section-head',
  '.stat',
  '.logo-strip',
  '.contact__head > *',
  '.contact__side > *',
  '.faq__head',
  '.faq__list',
  '.faq-group__head',
  '.faq-group__list',
  '.svc__index',
  '.journal-filter',

  // Home
  '.studio__text > *',
  '.studio__media',
  '.projects__grid .project',
  '.projects__more',
  '.services__grid .service',
  '.numbers__text .section-head__title',
  '.numbers__text .lead',
  '.numbers__map',
  '.steps .step',
  '.journal__grid .post',
  '.testimonial',
  '.clients',

  // About
  '.story__head',
  '.story__body > *',
  '.story__img-wide',
  '.story__img-arch',
  '.founder-feature > *',
  '.founders__more',
  '.journey__item',

  // Services
  '.svc-card',
  '.phases .phase',
  '.swipe-hint',

  // Team
  '.team-grid .member',
  '.team-join',

  // Projects, Journal (cards also appear when a filter is changed)
  '.projects-list .project',
  '.projects-empty',
  '.post-grid .post-card',
  '.journal-page .lead',
  '.journal-more',

  // Project detail
  '.pd-intro__text > *',
  '.facts',
  '.pj-phase__head',
  '.pj-stage',
  '.materials',
  '.pd-testimonial__photo',
  '.pd-testimonial__body',
  '.rp-track',

  // Single journal post
  '.article__lead',
  '.article__body > *',

  // Contact page
  '.contact-page__intro > *',
  '.contact-page__form',
  '.visit__map',
  '.visit__side > *',

  // 404 / coming soon
  '.notfound__body > *',
  '.coming-soon__inner > *',
].join(',');

// One hook for the whole site: mount it once (see ScrollReveal in App.jsx).
// It re-runs on every page change, and a MutationObserver picks up content that
// appears later (filtered project cards, journal posts, a project loaded by its slug).
export default function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target); // animate once only
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    const seen = new WeakSet();
    const scan = () => {
      const fresh = [...document.querySelectorAll(TARGETS)].filter((el) => !seen.has(el));
      // Stagger siblings found together: 0ms, 100ms, 200ms, then repeat
      const counts = new Map();
      fresh.forEach((el) => {
        const n = counts.get(el.parentElement) || 0;
        counts.set(el.parentElement, n + 1);
        seen.add(el);
        el.style.setProperty('--reveal-delay', `${(n % 3) * 100}ms`);
        el.classList.add('reveal');
        io.observe(el);
      });
    };

    scan();

    // Pick up elements added after the first render (batched to one scan per frame)
    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);
}