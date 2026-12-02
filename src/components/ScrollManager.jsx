import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// On every page change: jump to the top, or to #section when the link has one
// (e.g. "/about#founder" from the Team page scrolls to the founder section).
// Once scrolled, the #section is removed from the address bar so the URL stays clean.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Hide "#founder" etc. from the address bar (the scroll is unaffected)
        window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      }, 0);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
    // key changes on every navigation, so clicking the same #link twice still scrolls
  }, [pathname, hash, key]);

  return null;
}