// Details shared by every page: header, footer and the "Let's talk" section.

export const contact = {
  phone: '+91 95673 16961',
  phoneHref: 'tel:+919567316961',
  whatsappHref: 'https://wa.me/919567316961',
  email: '[studio email]',
  emailHref: '/contact', // change to 'mailto:name@studio.com' once the email is known
  pageHref: '/contact', // the Contact page
  addressLines: ['2nd Floor, PMK Tower', 'Near Civil Station', 'Calicut, Kerala 673020'],
  addressShort: '2nd Floor, PMK Tower, Near Civil Station, Calicut. Visits by appointment.',
  hours: '[Opening hours, e.g. Mon–Sat, 9:30 am – 6:00 pm]',
  // Map on the Contact page. For the exact pin, open the studio in Google Maps →
  // Share → Embed a map, and paste the src="…" link here.
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.7182139857578!2d75.78636287570734!3d11.282112249661267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65f5d47f5571d%3A0xe564398a575774ae!2sDZAN%20CONSULTANTS%20-%20Architectural%20and%20Structural%20Consultants!5e0!3m2!1sen!2sin!4v1796123384986!5m2!1sen!2sin',
  directionsHref: 'https://www.google.com/maps/dir/?api=1&destination=11.282112249661267,75.78636287570734',
};

// Main menu
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

// Footer-only links (Blog and FAQ are not in the main menu).
export const footerLinks = [
  { label: 'Journal', to: '/journal' },
  { label: 'FAQ', to: '/faq' },
];

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/dzanconsultants/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/p/Dzan-Consultants-61592443649577/', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://in.linkedin.com/company/dzan-consultants/', icon: 'linkedin' },
  { label: 'YouTube', href: 'https://youtube.com/@dzanconsultants?si=x-q_0mCE5UZW9TrX/', icon: 'youtube' },
];

// Browser-tab titles and the short descriptions Google shows under them.
// Each page sets its own title + description with <Seo /> (src/components/Seo.jsx);
// these are the defaults. The link preview for WhatsApp / Facebook / LinkedIn is in index.html.
export const seo = {
  siteName: 'DZAN Consultants',
  homeTitle: 'DZAN Consultants · Architecture, interiors and structural design in Calicut',
  description:
    'Architecture, interior and structural design studio in Calicut, Kerala. Homes, hospitality and interiors, from the first site visit to handover.',
};
