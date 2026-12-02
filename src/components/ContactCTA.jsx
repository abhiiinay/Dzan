import { Link } from 'react-router-dom';
import SectionLabel from './SectionLabel';
import { ArrowLong, ChatIcon, PhoneIcon, PinIcon } from './Icons';
import { contact } from '../data/site';

// "Have a project in mind? Let's talk." — ends every page.
// The enquiry form lives on the Contact page; this section links there,
// with quick WhatsApp and Call buttons alongside.
//   num    – the section number shown in the label ("09" on Home, "05" on About …)
//   image  – background photo
//   title  – heading, first part (white)
//   accent – heading, last part (teal)
//   intro  – the short line beside the heading
//   showPageLink – false hides the "Send us your brief" button (the FAQ page uses WhatsApp and Call only)
export default function ContactCTA({
  num,
  image = '/images/hero/tree-court-house.jpg',
  title = 'Have a project in mind?',
  accent = 'Let’s talk.',
  intro = 'Tell us about your plot and your idea. Send the details through our contact page, or reach us directly on WhatsApp or by phone.',
  showPageLink = true,
}) {
  return (
    <section id="contact" className="contact on-dark">
      <img src={image} alt="" className="contact__bg" loading="lazy" />
      <div className="contact__scrim" aria-hidden="true" />

      <div className="container contact__inner">
        <div className="contact__head">
          <SectionLabel num={num}>Start a project</SectionLabel>
          <h2 className="contact__title">
            {title} <span className="accent">{accent}</span>
          </h2>
        </div>

        <div className="contact__side">
          <p className="contact__intro">{intro}</p>
          <div className="contact__actions">
            {showPageLink && (
              <Link to={contact.pageHref} className="btn btn--light btn--lg contact__primary">
                Send us your brief <ArrowLong />
              </Link>
            )}
            <a href={contact.whatsappHref} className="btn btn--teal btn--lg">
              <ChatIcon /> WhatsApp
            </a>
            <a href={contact.phoneHref} className="btn btn--outline btn--lg">
              <PhoneIcon /> Call<span className="contact__phone">&nbsp;{contact.phone}</span>
            </a>
          </div>
          <span className="contact__address">
            <PinIcon /> {contact.addressShort}
          </span>
        </div>
      </div>
    </section>
  );
}