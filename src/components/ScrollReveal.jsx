import useScrollReveal from '../hooks/useScrollReveal';

// Mounted once in App.jsx (inside the router). Adds the fade-in-on-scroll
// animation to every page; nothing else needs to be added to individual pages.
export default function ScrollReveal() {
  useScrollReveal();
  return null;
}
