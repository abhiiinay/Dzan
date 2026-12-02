// =====================================================================
//  dzan consultants: CONTACT PAGE
//  4 parts, as in the brief:
//    1 Opening ("Let's talk.") · 2 Enquiry form · 3 Visit the studio · 4 FAQ
//  The opening and the form share the first screen. Each contact detail appears once:
//  WhatsApp, call and email next to the form; the address under "Visit the studio".
//  Contact details, opening hours and map links live in src/data/site.js.
//  Items in [square brackets] are placeholders for the studio's real content.
// =====================================================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import SectionLabel from '../components/SectionLabel';
import FAQ from '../components/FAQ';
import { contactFaqs } from '../data/faqs';
import { ArrowLong, LogoMark } from '../components/Icons';
import { contact } from '../data/site';
import Seo from '../components/Seo';

/* ---------------------------------------------------------------------
   CONTENT
   --------------------------------------------------------------------- */

const projectTypes = ['Home', 'Hospitality', 'Commercial', 'Interior', 'Other'];

// Optional field. Adjust the ranges to suit the studio.
const budgetRanges = ['Not sure yet', 'Under ₹25 lakh', '₹25–50 lakh', '₹50 lakh – ₹1 crore', 'Above ₹1 crore'];


/* ---------------------------------------------------------------------
   THE PAGE
   --------------------------------------------------------------------- */

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send the form somewhere before showing the thank-you message, e.g. Formspree:
    //   const data = Object.fromEntries(new FormData(e.currentTarget));
    //   await fetch('https://formspree.io/f/your-form-id', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //     body: JSON.stringify(data),
    //   });
    setSent(true);
  };

  return (
    <>
      <Seo title="Contact" description={`Talk to dzan consultants about your plot or project. Studio at PMK Tower, near Civil Station, Calicut. Call or WhatsApp ${contact.phone}.`} />
      {/* =============================================================
          SECTION 1–2 · OPENING + ENQUIRY FORM
          ============================================================= */}
      <section id="top" className="contact-page on-dark">
        <Header overlay active="/contact" />

        <div className="container contact-page__inner">
          <div className="contact-page__intro">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact</span>
            </nav>
            <h1 className="contact-page__title">
              Let’s <span className="accent">talk.</span>
            </h1>
            <p className="contact-page__lead">Tell us about your plot and your idea.</p>

            <ul className="contact-page__direct">
              <li>
                <span>Phone</span>
                <span className="contact-page__phone">
                  <a href={contact.phoneHref}>{contact.phone}</a>
                  <a href={contact.whatsappHref} className="contact-page__wa">
                    WhatsApp <ArrowLong width={18} />
                  </a>
                </span>
              </li>
              <li>
                <span>Email</span>
                <a href={contact.emailHref}>{contact.email}</a>
              </li>
            </ul>
          </div>

          <div className="contact-page__form form-panel">
            {sent ? (
              <div className="form__thanks" role="status">
                <span className="form__thanks-title">Thank you.</span>
                <span>We’ll call you soon.</span>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} aria-label="Project enquiry">
                <span className="form__title">Send an enquiry</span>
                <div className="form__grid">
                  <label className="field">
                    Name
                    <input type="text" name="name" autoComplete="name" required />
                  </label>
                  <label className="field">
                    Phone
                    <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required />
                  </label>
                  <label className="field">
                    Email
                    <input type="email" name="email" autoComplete="email" />
                  </label>
                  <label className="field">
                    Project type
                    <select name="projectType" defaultValue={projectTypes[0]}>
                      {projectTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    Location (town or district)
                    <input type="text" name="location" />
                  </label>
                  <label className="field">
                    Budget range (optional)
                    <select name="budget" defaultValue="">
                      <option value="">Select a range</option>
                      {budgetRanges.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field form__full">
                    Message
                    <textarea name="message" rows="3" />
                  </label>
                </div>
                <div className="form__foot">
                  <button type="submit" className="btn btn--light btn--lg">Send enquiry</button>
                  <span className="form__note">We reply within 2 working days.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <main>
        {/* =============================================================
            SECTION 3 · VISIT THE STUDIO
            ============================================================= */}
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head__title">
                <SectionLabel num="01">Visit the studio</SectionLabel>
                <h2 className="h2">
                  Come and <span className="accent">see us</span>
                </h2>
              </div>
              {/* <p className="lead">Visits by appointment.</p> */}
            </div>

            <div className="visit__grid">
              <div className="visit__map">
                <iframe
                  src={contact.mapEmbed}
                  title="Map showing the dzan consultants studio at PMK Tower, Calicut"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="visit__side">
                {/* Replace with a photo of the studio entrance, e.g. <img src="/images/contact/studio-entrance.jpg" alt="…" /> */}
                <div className="visit__photo">
                  <LogoMark className="visit__photo-mark" />
                  <span>[Photo of the studio entrance]</span>
                </div>

                <ul className="visit__details">
                  <li>
                    <span>Address</span>
                    <span>
                      {contact.addressLines.map((line) => (
                        <span key={line} className="footer__line">{line}</span>
                      ))}
                    </span>
                  </li>
                  <li>
                    <span>Opening hours</span>
                    <span>{contact.hours}</span>
                  </li>
                </ul>

                <div className="visit__actions">
                  <a href={contact.directionsHref} className="btn btn--dark" target="_blank" rel="noreferrer">
                    Get directions <ArrowLong width={22} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================
            SECTION 4 · FAQ (shared: components/FAQ.jsx)
            ============================================================= */}
        <FAQ num="02" items={contactFaqs} />
      </main>
    </>
  );
}
