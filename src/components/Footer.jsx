import { Link } from 'react-router-dom';
import { SocialIcon } from './Icons';
import { contact, footerLinks, navLinks, socials } from '../data/site';

// Until the studio's real email is added in site.js (still a [placeholder]), the footer
// shows "Send an enquiry" linking to the Contact page instead.
export default function Footer() {
  const hasEmail = !contact.email.startsWith('[') && contact.emailHref.startsWith('mailto:');

  return (
    <footer className="footer">
      {/* Content up to 1320px wide, centred */}
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <img src="/images/logo-teal.png" alt="dzan consultants" />
            <p>Architecture, interior and structural design. Based in Calicut, working across Kerala.</p>
            <div className="socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}>
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <span className="footer__heading">Studio</span>
            <span>
              {contact.addressLines.map((line) => (
                <span key={line} className="footer__line">{line}</span>
              ))}
            </span>
            {/* <span className="footer__muted">Visits by appointment.</span> */}
          </div>

          <div className="footer__col">
            <Link to={contact.pageHref} className="footer__heading footer__heading--link">Contact</Link>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.whatsappHref}>WhatsApp</a>
            {hasEmail ? (
              <a href={contact.emailHref}>{contact.email}</a>
            ) : (
              <Link to={contact.pageHref}>Send an enquiry</Link>
            )}
          </div>

          <nav className="footer__col footer__col--narrow" aria-label="Footer">
            <span className="footer__heading">Explore</span>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </nav>

          <div className="footer__col footer__col--narrow">
            <span className="footer__heading">More</span>
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>{link.label}</Link>
            ))}
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">DZAN</div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} dzan consultants. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}