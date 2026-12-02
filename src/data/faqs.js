// All FAQ questions live here, in one place. The FAQ page shows every group;
// the Services and Contact pages pick a few by id (see the bottom of this file).
// Answers in [square brackets] still need the studio's input. Confirm all answers with the studio.

export const faqGroups = [
  {
    id: 'getting-started',
    title: 'Getting started',
    intro: 'Where we work and how a project begins.',
    items: [
      {
        id: 'areas',
        q: 'Which areas do you work in?',
        a: 'We are based in Calicut and work across Kerala, from Kasaragod to Kochi.',
      },
      {
        id: 'get-started',
        q: 'How do we get started?',
        a: 'Send an enquiry or message us on WhatsApp. We will call you to understand your plot and your idea, then arrange a first meeting or a site visit.',
      },
      {
        id: 'first-meeting',
        q: 'What should we bring to the first meeting?',
        a: 'Your plot documents and survey sketch if you have them, a few photos of the site, a rough budget, and pictures of homes or rooms you like.',
      },
      {
        id: 'small-projects',
        q: 'Do you take on renovations or small projects?',
        a: '[Whether the studio takes on renovations, extensions or single-room interiors.]',
      },
    ],
  },
  {
    id: 'fees-and-time',
    title: 'Fees and timelines',
    intro: 'What it costs and how long it takes.',
    items: [
      {
        id: 'fees',
        q: 'How are your fees worked out?',
        a: '[How fees are set, e.g. a percentage of the construction cost or a fixed fee per stage, and when this is explained to the client.]',
      },
      {
        id: 'timeline',
        q: 'How long does a project take?',
        a: '[Typical timelines, e.g. design takes X months and construction Y months for a home, depending on its size.]',
      },
      {
        id: 'budget',
        q: 'Can you design to a fixed budget?',
        a: '[How the studio plans the design around the client’s budget and keeps costs in check during construction.]',
      },
    ],
  },
  {
    id: 'design-and-build',
    title: 'Design and construction',
    intro: 'What happens from the first sketch to handover.',
    items: [
      {
        id: 'one-service',
        q: 'Can we hire you for just one service?',
        a: 'Yes. You can bring us in for architecture, interiors, structural design or landscape on their own, or for the whole project.',
      },
      {
        id: '3d',
        q: 'Will we see the design in 3D?',
        a: 'Yes. During design development you get plans, sections and 3D views, so you can see your home before it is built.',
      },
      {
        id: 'permit',
        q: 'Do you handle the building permit?',
        a: 'Yes. We prepare the detailed drawings and take them through local approval before construction starts.',
      },
      {
        id: 'builder',
        q: 'Do you help us choose a builder?',
        a: 'Yes. Before construction starts, we compare rates from builders with you and help you choose the contractor.',
      },
      {
        id: 'site-visits',
        q: 'Do you visit the site during construction?',
        a: 'Yes. We visit at each key stage, from the foundation and structure to the finishing, and check the work against the drawings.',
      },
    ],
  },
];

// Every question by id, for picking a few on other pages.
const byId = Object.fromEntries(faqGroups.flatMap((g) => g.items).map((item) => [item.id, item]));
export const pickFaqs = (ids) => ids.map((id) => byId[id]).filter(Boolean);

// The short FAQ sections on other pages
export const contactFaqs = pickFaqs(['areas', 'get-started', 'fees']);
export const servicesFaqs = pickFaqs(['one-service', 'builder', 'site-visits', 'timeline']);
