import { useEffect } from 'react';
import { seo } from '../data/site';

// Sets the browser-tab title and the description Google shows for the page.
//   title       – page name, shown as "About | dzan consultants" (leave out on the Home page)
//   description – one or two sentences, about 150 characters at most
//   noindex     – true on pages Google should not list (e.g. "page not found")
// The link preview for WhatsApp / Facebook / LinkedIn is set once, in index.html.
function setMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!content) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

// Keeps descriptions to a length Google shows in full
const clip = (text, max = 160) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

export default function Seo({ title, description, noindex = false }) {
  const fullTitle = title ? `${title} | ${seo.siteName}` : seo.homeTitle;
  const desc = clip(description || seo.description);

  useEffect(() => {
    document.title = fullTitle;
    setMeta('description', desc);
    setMeta('robots', noindex ? 'noindex' : null);
  }, [fullTitle, desc, noindex]);

  return null;
}
