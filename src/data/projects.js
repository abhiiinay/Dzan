// =====================================================================
//  PROJECTS
//  Used by the Projects page, every project detail page, the Home page
//  project cards and the Home hero slider.
//
//  SAMPLE PROJECTS: names, places, dates, descriptions and photos are stand-ins.
//  Replace them with the studio's real projects before launch.
//
//  Each project:
//    slug        – web address: /projects/<slug>
//    name, type ('Residential' | 'Hospitality' | 'Interior' | 'Commercial'), location
//    hero        – large image for the project page (at least 1600px wide)
//    image       – card image;  hoverImg – second image shown on hover
//    summary     – 2–3 lines about the project
//    status      – 'Completed' or 'Under construction'
//    start       – month of the first site visit, 'YYYY-MM'
//    offsets     – optional: months after the start for each stage (see STAGES below)
//    skip        – optional: stage ids that don't apply (e.g. an interior has no foundation)
//    current     – for projects still under way: the stage reached so far
//    expected    – for projects still under way: expected completion, e.g. 'Oct 2027'
//    phaseNotes  – optional: { planning, design, construction, handover } to replace a phase's 3–4 line description
//    stageImages – optional: { stageId: [{ src, alt }] } to replace the default photos
//    materials   – optional: [{ material, where, why }] (defaults to the list below)
//    testimonial – { quote, short, name, role, photo, photoAlt, photoPosition }
// =====================================================================

// The 4 phases and 16 stages of every project (the same list as the Services page).
// offset = default months after the first visit; need = the image this stage calls for;
// img = default STAND-IN photo shown for every project until the project gives its own
// in stageImages (null would show a labelled placeholder instead).
export const PHASES = [
  {
    id: 'planning', num: '01', title: 'Planning',
    summary: 'We walk the plot together, understand your needs, budget and lifestyle, and study the site through the seasons: sun, rain, wind and views. This sets a clear brief that every later decision, from first sketch to final handover, is checked against.',
  },
  {
    id: 'design', num: '02', title: 'Design',
    summary: 'The brief turns into first sketches and models, then into plans, sections and 3D views that we refine together until you sign off the final design. Detailed working drawings follow, and the local permit is applied for and received before any work starts on site.',
  },
  {
    id: 'construction', num: '03', title: 'Construction',
    summary: 'Rates are compared and a builder chosen. Footings are cast, the structure rises, walls and roof close the building, and services go in. Plaster, flooring, joinery and paint finish the interiors.',
  },
  {
    id: 'handover', num: '04', title: 'Handover',
    summary: 'Every room is inspected and each small fault is fixed before the family takes over. The keys are handed over, final photographs are taken, and we stay in touch as the family moves in and settles into the finished home.',
  },
];

const STAGES = [
  { id: 'first-visit', phase: 'planning', name: 'First visit', note: 'We walk the plot together.', offset: 0, need: 'Site photo', img: '/images/process/brief-site-visit.jpg' },
  { id: 'brief', phase: 'planning', name: 'The brief', note: 'Your needs, budget and lifestyle.', offset: 0, need: 'Brief sketch', img: '/images/process/brief-meeting.jpg' },
  { id: 'site-study', phase: 'planning', name: 'Site study', note: 'Sun, rain, wind and views.', offset: 1, need: 'Analysis diagram', img: '/images/process/site-study.jpg' },
  { id: 'concept', phase: 'design', name: 'Concept', note: 'First sketches and models.', offset: 2, need: 'Sketches, models', img: '/images/process/concept-sketch.jpg' },
  { id: 'development', phase: 'design', name: 'Development', note: 'Plans, sections and 3D views.', offset: 3, need: 'Drawings, 3D views', img: '/images/process/design-drawings.jpg' },
  { id: 'approval', phase: 'design', name: 'Approval', note: 'You sign off the final design.', offset: 5, need: 'Final render', img: '/images/process/final-design-model.jpg' },
  { id: 'drawings', phase: 'design', name: 'Drawings and permit', note: 'Detailed drawings and local approval.', offset: 6, need: 'Drawing sheet', img: '/images/process/drawing-set.jpg' },
  { id: 'builder', phase: 'construction', name: 'Builder', note: 'Rates compared, contractor chosen.', offset: 7, need: 'Site meeting photo', img: '/images/process/builder-agreement.jpg' },
  { id: 'foundation', phase: 'construction', name: 'Foundation', note: 'Clearing, marking and footings.', offset: 8, need: 'Site photo', img: '/images/process/foundation.jpg' },
  { id: 'structure', phase: 'construction', name: 'Structure', note: 'Columns, beams and slabs.', offset: 10, need: 'Site photo', img: '/images/process/construction-slab.jpg' },
  { id: 'walls-roof', phase: 'construction', name: 'Walls and roof', note: 'Masonry, openings and roofing.', offset: 12, need: 'Site photo', img: '/images/journal/site-masonry.jpg' },
  { id: 'services', phase: 'construction', name: 'Services', note: 'Electrical, plumbing and lighting.', offset: 14, need: 'Site photo', img: '/images/process/services-wiring.jpg' },
  { id: 'finishing', phase: 'construction', name: 'Finishing', note: 'Plaster, flooring, joinery and paint.', offset: 15, need: 'Material photos', img: 'HOVER' },
  { id: 'final-checks', phase: 'handover', name: 'Final checks', note: 'Every room inspected and fixed.', offset: 18, need: 'Site photo', img: '/images/process/final-checks.jpg' },
  { id: 'handover', phase: 'handover', name: 'Handover', note: 'Keys in hand, final photos taken.', offset: 19, need: 'Main hero photo', img: '/images/process/handover-keys.jpg' },
  { id: 'moved-in', phase: 'handover', name: 'Moved in', note: null, offset: 19, need: 'Family photo or quote', img: '/images/process/moved-in.jpg' },
];

// Materials table, from the brief's example. Projects can give their own list.
export const DEFAULT_MATERIALS = [
  { material: 'Laterite stone', where: 'Compound wall, plinth', why: 'Local, durable, cool' },
  { material: 'Exposed brick', where: 'Courtyard walls', why: 'Natural texture, no paint' },
  { material: 'Reinforced concrete', where: 'Foundation, columns, slabs', why: 'Strong structure' },
  { material: 'Reclaimed teak', where: 'Doors, windows, ceiling', why: 'Warm, long-lasting' },
  { material: 'Lime plaster', where: 'Inside walls', why: 'Breathes, stays cool' },
  { material: 'Red oxide flooring', where: 'Living areas', why: 'Cool underfoot, classic' },
  { material: 'Clay roof tiles', where: 'Sloping roof', why: 'Keeps heat out' },
  { material: 'Steel', where: 'Staircase, window frames', why: 'Slim and strong' },
  { material: 'Glass', where: 'Courtyard openings', why: 'Lets daylight in' },
];

const QUOTE_PLACEHOLDER = '[A short quote from the client about the project, two or three lines in their own words.]';

const projects = [
  {
    slug: 'tree-court-house',
    name: 'Tree Court House',
    type: 'Residential',
    location: 'Kozhikode, Kerala',
    hero: '/images/hero/tree-court-house.jpg',
    image: '/images/hero/tree-court-house.jpg',
    hoverImg: '/images/interiors/living-timber-wall.jpg',
    alt: 'Two-storey house wrapped around a large tree at dusk',
    summary: 'A family home planned around an old tree the family wanted to keep. The living room wraps around the trunk, and every room has a reason to look towards it.',
    status: 'Completed',
    start: '2023-02',
    stageImages: {
      concept: [{ src: '/images/journal/sketch-tree-house.jpg', alt: 'Pencil sketch of the house around the tree' }],
    },
    testimonial: {
      quote: QUOTE_PLACEHOLDER,
      name: '[Client name]',
      role: 'Homeowners · Tree Court House',
      photo: '/images/clients/client-family.jpg',
      photoAlt: 'Grandparents and a small child sitting under a tree outside their home',
      photoPosition: '45% center',
    },
  },
  {
    slug: 'timber-screen-house',
    name: 'Timber Screen House',
    type: 'Residential',
    location: 'Malappuram, Kerala',
    hero: '/images/hero/timber-screen-house.jpg',
    image: '/images/hero/timber-screen-house.jpg',
    hoverImg: '/images/interiors/stair-glazing.jpg',
    alt: 'House with a timber screen and black cladding',
    summary: 'A compact two-storey home behind a timber screen that gives privacy from the road while letting light and breeze through.',
    status: 'Completed',
    start: '2023-06',
    testimonial: {
      quote: QUOTE_PLACEHOLDER,
      name: '[Client name]',
      role: 'Homeowners · Timber Screen House',
      photo: '/images/clients/client-couple.jpg',
      photoAlt: 'Couple smiling together on a sofa at home',
    },
  },
  {
    slug: 'white-terrace-villa',
    name: 'White Terrace Villa',
    type: 'Residential',
    location: 'Kannur, Kerala',
    hero: '/images/hero/white-terrace-villa.jpg',
    image: '/images/hero/white-terrace-villa.jpg',
    hoverImg: '/images/projects/studio-white-house.jpg',
    alt: 'White house with deep terraces over a pool',
    summary: 'Deep terraces and overhangs shade a white villa that opens fully to its pool and garden.',
    status: 'Completed',
    start: '2022-09',
    offsets: [0, 0, 1, 2, 4, 6, 7, 8, 9, 11, 13, 15, 16, 19, 20, 20],
    testimonial: { quote: QUOTE_PLACEHOLDER, name: '[Client name]', role: 'Homeowners · White Terrace Villa', photo: null },
  },
  {
    slug: 'clad-block-residence',
    name: 'Clad Block Residence',
    type: 'Residential',
    location: 'Thrissur, Kerala',
    hero: '/images/services/services-hero.jpg',
    image: '/images/projects/clad-block-residence.jpg',
    hoverImg: '/images/interiors/lounge-clerestory.jpg',
    alt: 'Modern house with a timber-clad upper volume',
    summary: 'Two simple blocks on a narrow town plot, one wrapped in timber. The gap between them brings light into the middle of the house.',
    status: 'Completed',
    start: '2024-01',
    offsets: [0, 0, 1, 1, 3, 4, 5, 6, 7, 9, 11, 13, 14, 16, 17, 17],
    testimonial: { quote: QUOTE_PLACEHOLDER, name: '[Client name]', role: 'Homeowners · Clad Block Residence', photo: null },
  },
  {
    slug: 'marine-drive-apartment',
    name: 'Marine Drive Apartment',
    type: 'Interior',
    location: 'Kochi, Kerala',
    hero: '/images/projects/marine-drive-apartment-large.jpg',
    image: '/images/projects/marine-drive-apartment.jpg',
    hoverImg: '/images/interiors/bedroom.jpg',
    alt: 'Bright living room with a leather sofa and plants',
    summary: 'A full interior for a city apartment: new joinery, lighting and finishes, planned around the family’s collection of books and plants.',
    status: 'Completed',
    start: '2024-06',
    // An interior has no site study, foundation, structure or roof
    skip: ['site-study', 'foundation', 'structure', 'walls-roof'],
    offsets: [0, 0, null, 1, 2, 3, 3, 4, null, null, null, 5, 6, 8, 8, 8],
    materials: [
      { material: 'Reclaimed teak', where: 'Doors, shelving, wardrobe', why: 'Warm, long-lasting' },
      { material: 'Lime plaster', where: 'Feature walls', why: 'Soft texture, breathes' },
      { material: 'Red oxide flooring', where: 'Living and dining', why: 'Cool underfoot, classic' },
      { material: 'Cane', where: 'Cabinet doors', why: 'Light and airy' },
      { material: 'Steel', where: 'Book wall frame', why: 'Slim and strong' },
      { material: 'Linen', where: 'Curtains, upholstery', why: 'Cool in the heat' },
    ],
    testimonial: { quote: QUOTE_PLACEHOLDER, name: '[Client name]', role: 'Owners · Marine Drive Apartment', photo: null },
  },
  {
    slug: 'verandah-homestay',
    name: 'Verandah Homestay',
    type: 'Hospitality',
    location: 'Kannur, Kerala',
    hero: '/images/services/landscape.jpg',
    image: '/images/projects/verandah-homestay.jpg',
    hoverImg: '/images/projects/verandah-homestay-pool.jpg',
    alt: 'White house with a deep verandah, palms and a pool',
    summary: 'A family home turned guest house, with deep verandahs on both floors, a garden pool and rooms that each open to the outside.',
    status: 'Completed',
    start: '2022-04',
    testimonial: {
      quote: QUOTE_PLACEHOLDER,
      name: '[Client name]',
      role: 'Owner · Verandah Homestay',
      photo: '/images/clients/verandah-owner.jpg',
      photoAlt: 'Smiling man with a moustache standing on a garden path',
      photoPosition: '52% center',
    },
  },
  {
    slug: 'pool-pavilion-house',
    name: 'Pool Pavilion House',
    type: 'Residential',
    location: 'Palakkad, Kerala',
    hero: '/images/hero/pool-pavilion-house.jpg',
    image: '/images/hero/pool-pavilion-house.jpg',
    hoverImg: '/images/interiors/bedroom.jpg',
    alt: 'Modern house with a stone base and a long pool',
    summary: 'A single-storey pavilion on a stone base, stretched along a long pool. Currently under construction.',
    status: 'Under construction',
    start: '2025-12',
    current: 'structure',
    expected: 'Jul 2027',
    testimonial: null, // added once the family moves in
  },
];

/* ---------------------------------------------------------------------
   Helpers used by the pages
   --------------------------------------------------------------------- */

export default projects;
export const getProject = (slug) => projects.find((p) => p.slug === slug);
// Shown on cards and in the status filter: 'Completed' or 'Ongoing' (anything still under construction)
export const projectStatus = (p) => (p.status === 'Completed' ? 'Completed' : 'Ongoing');
export const projectStatuses = ['All', 'Completed', 'Ongoing'];
export const projectTypes = ['All', ...new Set(projects.map((p) => p.type))];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const toIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};
const fromIndex = (i) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;

// The project's stages, grouped by phase, each with its date and images.
export function getJourney(project) {
  const start = toIndex(project.start);
  const skip = new Set(project.skip || []);
  const currentPos = project.current ? STAGES.findIndex((s) => s.id === project.current) : STAGES.length - 1;
  let n = 0;

  const stages = STAGES.map((s, i) => {
    if (skip.has(s.id)) return null;
    n += 1;
    const offset = project.offsets?.[i] ?? s.offset;
    const upcoming = i > currentPos;
    const resolve = (img) => {
      if (img === 'HERO') return [{ src: project.hero, alt: project.alt }];
      if (img === 'HOVER') return [{ src: project.hoverImg, alt: `${project.name}, finished interior` }];
      if (img === 'CLIENT') return project.testimonial?.photo ? [{ src: project.testimonial.photo, alt: project.testimonial.photoAlt || '' }] : [];
      return img ? [{ src: img, alt: `${s.name}, ${project.name}` }] : [];
    };
    const images = upcoming ? [] : project.stageImages?.[s.id] || resolve(s.img);
    return {
      ...s,
      num: String(n).padStart(2, '0'),
      // "Moved in" shows a short line from the client (add testimonial.short), or a placeholder
      note: s.id === 'moved-in' ? (upcoming ? 'The family moves in.' : project.testimonial?.short || '[Short client quote]') : s.note,
      date: upcoming ? null : fromIndex(start + offset),
      month: start + offset,
      upcoming,
      images,
      placeholder: !upcoming && images.length === 0 && s.need ? s.need : null,
    };
  }).filter(Boolean);

  return PHASES.map((phase) => ({ ...phase, stages: stages.filter((s) => s.phase === phase.id) })).filter(
    (phase) => phase.stages.length,
  );
}

// Quick facts for the panel at the top of the project page.
export function getFacts(project) {
  const all = getJourney(project).flatMap((p) => p.stages);
  const at = (id) => all.find((s) => s.id === id);
  const first = all[0];
  const designDone = at('drawings') || at('approval');
  const buildStart = at('foundation') || at('builder');
  const finishing = at('finishing');
  const handover = at('handover');
  const months = (a, b) => (a && b && !a.upcoming && !b.upcoming ? b.month - a.month : null);
  const total = months(first, handover);

  return [
    { label: 'Project start', value: first.date, sub: 'First site visit' },
    { label: 'Design completed', value: designDone?.date || 'In progress' },
    { label: 'Construction start', value: buildStart?.date || 'Not started' },
    {
      label: 'Completion',
      value: handover && !handover.upcoming ? handover.date : project.expected ? `Expected ${project.expected}` : 'In progress',
    },
    {
      label: 'Total duration',
      value: total !== null ? `${total} months` : 'In progress',
      sub:
        total !== null
          ? `Design ${months(first, buildStart)} · Construction ${months(buildStart, finishing)} · Finishing ${months(finishing, handover)}`
          : null,
    },
    { label: 'Status', value: project.status },
  ];
}