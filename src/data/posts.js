// =====================================================================
//  JOURNAL POSTS
//  SAMPLE POSTS: these show how the Journal works. Replace them with the
//  studio's own posts (the brief asks for at least 3 to start) before launch.
//
//  Each post:
//    slug     – the web address: /journal/<slug> (lowercase, words joined by -)
//    type     – 'Article' | 'Sketch' | 'Site update'
//    date     – 'YYYY-MM-DD' (the list is sorted newest first automatically)
//    title, summary (1–2 lines), cover image + alt text
//    body     – blocks shown in order:
//               { p: 'Paragraph' }
//               { h: 'Subheading' }
//               { img: '/images/…', alt: '…', caption: '…' }
//               { quote: 'A short line to pull out' }
//               { list: ['Point one', 'Point two'] }
// =====================================================================

export const postTypes = [
  { label: 'All', value: 'all' },
  { label: 'Articles', value: 'Article' },
  { label: 'Sketches', value: 'Sketch' },
  { label: 'Site updates', value: 'Site update' },
];

const posts = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'walls-up-openings-framed',
    type: 'Site update',
    date: '2026-11-24',
    title: 'Walls up, openings framed',
    summary: 'Masonry complete on the ground floor. Roof framing starts next.',
    cover: '/images/journal/site-masonry.jpg',
    coverAlt: 'Exposed brick walls and timber props during building work',
    body: [
      { p: 'A good month on site. The ground-floor masonry is finished, every window and door opening is framed, and the lintels are in place over each one. For the first time, you can walk through the house and feel the size of the rooms.' },
      { h: 'What happened this month' },
      { p: 'The walls went up course by course, with a sill band at window height and a lintel band above the openings. These concrete bands tie the walls together and give the windows a firm base and head, which matters in a region where walls take months of heavy rain.' },
      { p: 'Each wall was checked for line and plumb as it rose. Small errors are easy to fix while the mortar is fresh and very hard to fix once the plaster is on.' },
      { img: '/images/about/studio-drawings.jpg', alt: 'Architect checking drawings at a desk', caption: 'Opening sizes checked against the window schedule before the frames are ordered.' },
      { h: 'Why we check the openings now' },
      { p: 'Windows and doors are made to measure. If an opening is a few millimetres off, the frame will not sit true, and the gap ends up filled with mortar that cracks later. So before any frame is ordered, we measure every opening on site and compare it with the window and door schedule in the drawings.' },
      { p: 'We also check the sill heights. Windows that line up from room to room make the house feel calm from inside, and from the street.' },
      { quote: 'Small corrections happen early, while they are still easy, rather than after the walls are plastered.' },
      { h: 'Getting ready for the roof' },
      { p: 'Next comes the roof framing. The slope and the depth of the overhangs were set at the design stage to throw the rain well clear of the walls. Once the roof is on and tiled, the house is closed against the weather and the work can move inside.' },
      { list: ['Roof framing and tiling', 'Electrical conduits cut into the walls before plastering', 'Water supply and drainage lines for the kitchen and bathrooms', 'Door and window frames fixed in place'] },
      { img: '/images/hero/timber-screen-house.jpg', alt: 'Finished house with a timber screen and dark cladding', caption: 'Where it is heading: the house as designed.' },
      { p: 'We will post the next update when the roof is on.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'a-house-drawn-around-an-old-tree',
    type: 'Sketch',
    date: '2026-11-12',
    title: 'A house drawn around an old tree',
    summary: 'Keeping the tree shaped every room. A page from the sketchbook.',
    cover: '/images/journal/sketch-tree-house.jpg',
    coverAlt: 'Pencil sketch of a house built around a tree',
    body: [
      { p: 'The tree was there long before the plot was bought, and the family wanted to keep it. So the first sketch started with the tree, not the house.' },
      { h: 'Starting with the tree' },
      { p: 'On the first visit we measured the canopy, noted where the main roots ran, and watched where its shade fell in the morning and the afternoon. The house had to keep clear of the roots, so the foundations were placed outside the root zone and the plan bends around it.' },
      { quote: 'The tree was there first, so it got the first line on the page.' },
      { h: 'Rooms that look at the tree' },
      { p: 'The living room wraps around the trunk on two sides, so the tree becomes the view from the sofa and the dining table. The stair climbs beside a tall window that looks straight into the branches.' },
      { p: 'Upstairs, the bedrooms sit on the side where the canopy gives shade in the afternoon. That shade does real work: it keeps the rooms cooler at the hottest time of the day, without blinds drawn against the view.' },
      { img: '/images/about/studio-drawings.jpg', alt: 'Hand drawing plans at a desk', caption: 'Working the plan out around the tree.' },
      { h: 'From sketch to building' },
      { p: 'The sketch became a series of models and then measured plans. Some ideas changed along the way, but the main one never did: every room has a reason to look towards the tree.' },
      { p: 'Even the roof plays its part. Rainwater from the roof is led towards the tree rather than away from it, so the tree keeps getting the water it always had.' },
      { img: '/images/hero/tree-court-house.jpg', alt: 'Finished house around a large tree at dusk', caption: 'The same idea, built.' },
      { img: '/images/interiors/living-timber-wall.jpg', alt: 'Living room with a timber wall and large windows', caption: 'Inside, the living room opens towards the tree.' },
      { p: 'A page from the sketchbook, and the house it became.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'why-every-project-starts-with-a-walk-around-the-plot',
    type: 'Article',
    date: '2026-10-30',
    title: 'Why every project starts with a walk around the plot',
    summary: 'Sun, rain, wind and views: what we look for on the first visit, and how it shapes the first sketch.',
    cover: '/images/projects/verandah-homestay-pool.jpg',
    coverAlt: 'White villa with terraces above a pool',
    body: [
      { p: 'Before any drawing, we walk the plot with the family. A site plan shows the boundaries, but only a visit shows how the land actually behaves: where it is hot, where it stays wet, where the breeze comes from and what you will see from each corner.' },
      { p: 'It is also the first time we hear, on the ground, how the family wants to live. Where the children will play, where the car will go, which neighbour they would rather not look at. All of it ends up in the design.' },
      { h: 'Where the sun comes from' },
      { p: 'We note where the morning and afternoon sun fall, because that decides where the bedrooms, the verandah and the deepest roof overhangs go. In Kerala, the west sun in the afternoon is the one to watch. Rooms that face it need shade, or they need to be rooms you do not use at four o’clock.' },
      { img: '/images/process/brief-site-visit.jpg', alt: 'People standing together on a building site', caption: 'The first visit: walking the plot with the family.' },
      { h: 'Where the rain goes' },
      { p: 'The monsoon shapes everything here. We look at how water runs across the plot, where it collects after a heavy shower, and how the road and the neighbours’ land drain onto it. That tells us how high the plinth needs to be and where the drains should run.' },
      { h: 'Where the breeze comes from' },
      { p: 'A house that catches the breeze needs fewer fans and less air conditioning. We note the direction of the wind and plan openings on opposite sides of the rooms, so air can move straight through.' },
      { quote: 'A site plan shows the boundaries. Only a visit shows how the land behaves.' },
      { h: 'What you will see from inside' },
      { p: 'Views, neighbours and trees all decide where the openings go. A good window frames something worth looking at, a tree, the sky, a paddy field, and keeps out what is not.' },
      { list: ['Where the sun rises and sets', 'How the water runs, and where it collects', 'The direction of the breeze', 'Trees worth keeping', 'Views worth framing, and ones to screen', 'Access for the road, parking and construction'] },
      { img: '/images/services/landscape.jpg', alt: 'Garden with palms and a pool beside a house', caption: 'Trees, water and shade all start on the first visit.' },
      { h: 'What happens next' },
      { p: 'Everything we learn on that walk goes into the site study: a set of simple drawings that map the sun, rain, wind and views. The site study shapes the first sketch, and the first sketch shapes everything after it.' },
      { img: '/images/process/design-drawings.jpg', alt: 'Architect drawing plans at a desk', caption: 'From the site study to the first sketch.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'slab-cast-on-the-first-floor',
    type: 'Site update',
    date: '2026-10-14',
    title: 'Slab cast on the first floor',
    summary: 'Reinforcement checked, concrete poured and curing under way.',
    cover: '/images/process/construction-slab.jpg',
    coverAlt: 'Workers fixing steel reinforcement for a concrete slab',
    body: [
      { p: 'The first-floor slab is cast. It is one of the biggest days on any site: everything below it has to be right, and everything above it depends on it.' },
      { h: 'Before the pour' },
      { p: 'A slab is only as good as the preparation. Over the days before the pour, the shuttering was levelled and propped, and the reinforcement was tied in place bar by bar.' },
      { p: 'On the morning of the pour, we went through the reinforcement against the structural drawings one last time. Anything that goes into the slab has to be in before the concrete: the electrical conduits, the boxes for ceiling fans and lights, and the openings for the stair and the ducts.' },
      { list: ['Shuttering levels and props', 'Bar sizes and spacing against the drawings', 'Cover blocks under the steel, so the bars stay inside the concrete', 'Electrical conduits and fan boxes in place', 'Openings for the stair and the ducts'] },
      { img: '/images/about/studio-drawings.jpg', alt: 'Drawings being checked at a desk', caption: 'Structural drawings, checked on site before the pour.' },
      { h: 'The pour' },
      { p: 'The concrete went in as one continuous pour, so there are no weak joints across the slab. As it was placed, it was vibrated to settle it around the steel and push out trapped air.' },
      { quote: 'Everything that goes into the slab has to be in before the concrete.' },
      { h: 'Curing' },
      { p: 'Concrete keeps getting stronger for weeks after it is poured, but only if it stays wet. The slab is now being cured: kept covered with water so it does not dry out too fast and crack.' },
      { p: 'The props underneath stay in place until the slab has gained enough strength to carry itself. Only then do they come out.' },
      { h: 'What is next' },
      { p: 'Once the props are out, the first-floor columns and walls start going up, and the house begins to show its full height.' },
      { img: '/images/services/structural.jpg', alt: 'Steel and timber stair beside full-height glazing', caption: 'Where the structure ends up: a slim stair in a finished house.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'designing-for-the-monsoon',
    type: 'Article',
    date: '2026-09-28',
    title: 'Designing for the monsoon',
    summary: 'Deep eaves, sloping roofs and raised plinths: how a house stays dry and cool through the rains.',
    cover: '/images/services/landscape.jpg',
    coverAlt: 'House with a deep verandah and palms beside a pool',
    body: [
      { p: 'A house in Kerala has to handle months of heavy rain and months of heat, often in the same year. The best answers are often the oldest ones, and the traditional houses of the region show most of them.' },
      { h: 'Roofs that shed water' },
      { p: 'Sloping roofs move water away quickly, with no flat surface for it to sit on. Clay tiles on a sloping roof also keep the heat out of the rooms below, and the space under the slope lets warm air rise away from the people.' },
      { h: 'Deep eaves' },
      { p: 'Deep overhangs keep the rain off the walls and windows. That means windows can stay open during a shower, walls stay drier, and the plaster lasts longer. The same overhangs shade the walls from the sun in the hot months.' },
      { img: '/images/hero/white-terrace-villa.jpg', alt: 'White house with deep overhanging terraces', caption: 'Deep overhangs shade the walls and keep the rain off.' },
      { quote: 'A window you can leave open in the rain is worth more than any air conditioner.' },
      { h: 'Raised floors' },
      { p: 'A raised plinth keeps the floor dry when the ground is wet, and keeps damp from rising into the walls. How high it should be depends on the site, which is why we look at where the water goes on the very first visit.' },
      { h: 'Verandahs and sit-outs' },
      { p: 'A covered verandah gives the family a place to sit outside even in the rain. It also acts as a buffer, shading the rooms behind it and keeping the worst of the weather off the front door.' },
      { img: '/images/projects/verandah-homestay.jpg', alt: 'White house with a deep verandah and palms', caption: 'A deep verandah: shade in summer, shelter in the rain.' },
      { h: 'Air that moves' },
      { p: 'Cross-ventilation does the rest. Openings on opposite sides of a room let the breeze carry heat and humidity out. High windows and vents let warm air escape at the top of the room.' },
      { list: ['Sloping roofs with clay tiles', 'Deep eaves over walls and windows', 'A plinth raised above the wettest ground', 'Covered verandahs and sit-outs', 'Openings on opposite sides of each room', 'Drains and rainwater collection planned from the start'] },
      { h: 'Collecting the rain' },
      { p: 'So much rain falls in a few months that it makes sense to keep some of it. Roof water can be led to a tank or back into the ground, which helps the well through the dry months.' },
      { img: '/images/interiors/lounge-clerestory.jpg', alt: 'Living room with a long high window', caption: 'High windows let warm air out and daylight in.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'first-sketch-a-timber-clad-house',
    type: 'Sketch',
    date: '2026-09-10',
    title: 'First sketch: a timber-clad house',
    summary: 'Two simple volumes, one wrapped in timber, on a narrow town plot.',
    cover: '/images/process/concept-sketch.jpg',
    coverAlt: 'Pencil sketch of a two-storey house with a timber-clad volume',
    body: [
      { p: 'A narrow plot in town, with neighbours close on both sides and the street at the front. The family wanted light, privacy and a house that felt calm despite the busy road.' },
      { h: 'Two simple volumes' },
      { p: 'The sketch splits the house into two simple blocks. The gap between them lets light and air reach the middle of the plan, which would otherwise be the darkest part of a narrow house.' },
      { p: 'The lower block holds the living and dining rooms, opening to a small garden at the back. The upper block, set slightly forward, holds the bedrooms and shades the entrance below.' },
      { quote: 'On a tight plot, the gaps matter as much as the rooms.' },
      { h: 'Why timber' },
      { p: 'The upper block is wrapped in timber to soften it from the street. Timber gives warmth and texture where plain plaster would feel hard, and it ages into a quieter colour over time.' },
      { p: 'Cladding in a wet climate needs care. The boards sit on battens with an air gap behind them, so rain that gets behind the boards can drain and the wall stays dry. The timber is treated, and the roof overhang protects the top edge.' },
      { img: '/images/projects/clad-block-residence.jpg', alt: 'Modern house with a timber-clad upper volume', caption: 'The finished house, seen from the garden.' },
      { h: 'From sketch to drawings' },
      { p: 'The sketch was tested with a simple model, then developed into plans, sections and 3D views. The proportions shifted a little as the rooms were worked out, but the two blocks and the timber wrap stayed exactly where the sketch put them.' },
      { img: '/images/services/services-hero.jpg', alt: 'Two-storey house with a timber-clad upper floor and a lawn', caption: 'Two blocks, one wrapped in timber.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'choosing-materials-that-age-well',
    type: 'Article',
    date: '2026-08-22',
    title: 'Choosing materials that age well',
    summary: 'Laterite, lime plaster, teak and clay tiles: local materials that get better with time.',
    cover: '/images/interiors/living-timber-wall.jpg',
    coverAlt: 'Living room with a timber wall and a white sofa',
    body: [
      { p: 'The materials we like most are the ones that look better in ten years than on the day they are finished. In a climate this wet and this warm, they also have to cope with damp, heat and a long monsoon.' },
      { p: 'Here are the ones we come back to again and again, where we use them and why.' },
      { h: 'Laterite stone' },
      { p: 'Local, durable and naturally cool. Laterite works well for compound walls and plinths, and its warm red colour suits the landscape it comes from.' },
      { h: 'Exposed brick' },
      { p: 'For courtyard walls, exposed brick gives a natural texture with no paint to maintain. It weathers slowly and gracefully.' },
      { h: 'Lime plaster' },
      { p: 'Lime plaster lets walls breathe. Moisture can pass through it instead of being trapped in the wall, which keeps rooms cooler and helps stop damp patches and peeling paint.' },
      { img: '/images/interiors/lounge-clerestory.jpg', alt: 'Living room with timber floor and a long window', caption: 'Timber and plaster, warm and calm.' },
      { quote: 'Choose materials that look better in ten years than on the day they are finished.' },
      { h: 'Reclaimed teak' },
      { p: 'For doors, windows and ceilings, reclaimed teak is warm, stable and long-lasting. Old timber has already done its moving, so it is less likely to twist once it is fixed in place.' },
      { h: 'Red oxide flooring' },
      { p: 'Cool underfoot and a classic in Kerala homes. A red oxide floor takes on a soft shine with years of use.' },
      { h: 'Clay roof tiles' },
      { p: 'Clay tiles keep the heat out of the rooms below and shed the rain quickly on a sloping roof.' },
      { h: 'Steel and glass' },
      { p: 'Where we want something slim and strong, like a staircase or a large window frame, we use steel. Glass lets daylight into courtyards and deep rooms.' },
      { img: '/images/interiors/stair-glazing.jpg', alt: 'Steel and timber stair beside full-height glazing', caption: 'Steel for a slim stair, glass for daylight.' },
      { list: ['Laterite stone: compound walls and plinths', 'Exposed brick: courtyard walls', 'Reinforced concrete: foundations, columns and slabs', 'Reclaimed teak: doors, windows and ceilings', 'Lime plaster: inside walls', 'Red oxide: living-area floors', 'Clay tiles: sloping roofs', 'Steel and glass: stairs, frames and courtyard openings'] },
      { p: 'Every project has its own list, chosen with the family. The best list is usually short, local and honest about how each material will look in years to come.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'setting-out-on-site',
    type: 'Site update',
    date: '2026-08-05',
    title: 'Setting out on site',
    summary: 'Marking the plot and checking levels before the foundation is dug.',
    cover: '/images/process/brief-site-visit.jpg',
    coverAlt: 'People standing together on a building site',
    body: [
      { p: 'Construction has started. Before a single trench is dug, the house has to be drawn on the ground, full size, exactly where the drawings say it should be.' },
      { h: 'Clearing the plot' },
      { p: 'The plot was cleared of growth and debris, keeping the trees marked for protection in the design. A fixed reference point was set on site, so every level from here on is measured from the same mark.' },
      { h: 'Marking out' },
      { p: 'Using the setting-out drawing, the walls and columns were marked on the ground with lines and pegs. The corners were checked by measuring the diagonals: if both diagonals of a room match, the corners are square.' },
      { quote: 'A few centimetres out at the start becomes a crooked wall at the end.' },
      { img: '/images/process/design-drawings.jpg', alt: 'Architect working on drawings at a desk', caption: 'The setting-out drawing: every wall and column, measured from fixed points.' },
      { h: 'Levels and the plinth' },
      { p: 'Levels were taken across the whole site to set the height of the plinth. It needs to sit safely above the water that runs across the plot in the monsoon, which we mapped on the very first visit.' },
      { list: ['Plot cleared, protected trees fenced off', 'Fixed reference point set for all levels', 'Walls and columns marked with lines and pegs', 'Diagonals checked so every corner is square', 'Plinth height set above the monsoon water'] },
      { h: 'What is next' },
      { p: 'With the marking checked and signed off, excavation for the foundation begins. The next update will show the footings going in.' },
      { img: '/images/about/studio-drawings.jpg', alt: 'Hand drawing plans at a desk', caption: 'Checked on site, against the drawings, before anything is dug.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'bringing-daylight-into-the-middle-of-the-house',
    type: 'Article',
    date: '2026-07-18',
    title: 'Bringing daylight into the middle of the house',
    summary: 'Courtyards, high windows and skylights that light a room without heating it.',
    cover: '/images/interiors/lounge-clerestory.jpg',
    coverAlt: 'Living room with a long high window',
    body: [
      { p: 'Deep plans and wide verandahs keep houses cool, but they can leave the middle rooms dark. The answer is not more windows in the outside walls. It is bringing light in from above, or from the inside.' },
      { h: 'Courtyards' },
      { p: 'An open courtyard in the middle of the house lights every room around it and pulls air through the plan. It is an old idea in Kerala homes, and it still works: the rooms around a courtyard get daylight all day without direct sun on the walls.' },
      { img: '/images/about/studio-lounge.jpg', alt: 'Light-filled room with tall arched windows', caption: 'Soft, even daylight from tall openings.' },
      { h: 'High windows' },
      { p: 'A long window high in the wall lets light reach deep into a room while keeping direct sun off the floor and the furniture. It also lets warm air escape at the top of the room.' },
      { quote: 'Good daylight is even and soft. Direct sun is something to control, not to collect.' },
      { h: 'Skylights, with shade' },
      { p: 'A skylight brings in a lot of light, and a lot of heat with it. We use them with care: small, shaded, or facing away from the strongest sun, so they light the room without warming it.' },
      { h: 'Light through the inside' },
      { p: 'Glass between rooms, open stairs and doorways lined up with windows all let daylight travel further into the plan. A stair beside a tall window can light two floors at once.' },
      { img: '/images/interiors/stair-glazing.jpg', alt: 'Stair beside full-height glazing', caption: 'Light from the side and from above.' },
      { list: ['A courtyard at the heart of the plan', 'Long windows high in the wall', 'Small, shaded skylights', 'Glass between rooms and open stairs', 'Light-coloured walls and ceilings to spread the light'] },
      { h: 'Light without heat' },
      { p: 'Every opening is a balance between light, heat and privacy. The site study tells us where the sun comes from, so we can place each opening where it lets in light and keeps out the heat.' },
      { img: '/images/interiors/bedroom.jpg', alt: 'Calm bedroom with soft daylight', caption: 'A calm room, lit without glare.' },
    ],
  },
];

// Newest first
const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export default sorted;

export const getPost = (slug) => sorted.find((p) => p.slug === slug);

// Up to 3 other posts: same type first, then the newest of the rest
export function getRelatedPosts(post, count = 3) {
  const others = sorted.filter((p) => p.slug !== post.slug);
  const sameType = others.filter((p) => p.type === post.type);
  const rest = others.filter((p) => p.type !== post.type);
  return [...sameType, ...rest].slice(0, count);
}

// '2026-11-24' → '24 Nov 2026' (built from the parts, so it never shifts by a day)
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// About 200 words a minute
export function readingTime(post) {
  const text = post.body.map((b) => b.p || b.h || b.quote || (b.list ? b.list.join(' ') : '')).join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}
