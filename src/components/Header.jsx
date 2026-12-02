import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { navLinks, contact } from '../data/site';
import { MenuIcon, CloseIcon } from './Icons';

// overlay: sits on top of a full-width photo (Home and About heroes).
// Without it the header has its own dark bar.
// active: the menu link of the current page, e.g. "/" or "/about".
export default function Header({ overlay = false, active = '/' }) {
  const [open, setOpen] = useState(false);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`header${overlay ? ' header--overlay' : ''}`}>
        <Link to="/" className="header__logo">
          <img src="/images/logo-white.png" alt="dzan consultants, home" />
        </Link>
        <nav className="nav" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={link.to === active ? 'is-active' : undefined}
              aria-current={link.to === active ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          Menu <MenuIcon />
        </button>
      </header>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <img src="/images/logo-white.png" alt="dzan consultants" />
            <button type="button" className="mobile-menu__close" aria-label="Close menu" onClick={close}>
              <CloseIcon />
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={close}
                className={link.to === active ? 'is-active' : undefined}
                aria-current={link.to === active ? 'page' : undefined}
              >
                {link.label}
                <span>{String(i + 1).padStart(2, '0')}</span>
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__actions">
            <a className="btn btn--teal" href={contact.whatsappHref}>WhatsApp us</a>
            <a className="btn btn--outline" href={contact.phoneHref}>Call {contact.phone}</a>
          </div>
        </div>
      )}
    </>
  );
}
