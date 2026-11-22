// Everything OneShot Flicks sells, in one place. Change a price or wording here and every
// page (and the order form) picks it up on the next build. Prices are introductory, in CAD.

export const PRICE_NOTE = 'Introductory prices in Canadian dollars. Prints and shipping are extra where noted.';

// The three game-day packages families choose from after a private preview gallery.
export const packages = [
  {
    id: 'game-day',
    name: 'Game Day',
    price: '$25',
    tagline: 'The easy way in',
    items: ['5 edited action photos of one athlete', 'Full-resolution and social-media sizes', 'Private download link']
  },
  {
    id: 'spotlight',
    name: 'Athlete Spotlight',
    price: '$55',
    tagline: 'Most popular',
    featured: true,
    items: ['10 edited action photos', '30–45 second highlight reel', 'Vertical format for Instagram and TikTok']
  },
  {
    id: 'premium',
    name: 'Athlete Premium',
    price: '$85',
    tagline: 'The full set',
    items: ['15 edited action photos', '60 second highlight reel', 'Personalized digital athlete poster']
  }
];

export const addOns = [
  { name: 'Single edited photo', price: '$8' },
  { name: 'Athlete trading card', price: '$15', note: 'Name, number and sport on a collectible card design' },
  { name: 'Action sequence poster', price: '$35', note: '3–5 moments of one play combined into one image' },
  { name: 'Printed athlete poster', price: '$45–60' },
  { name: 'Senior athlete collection', price: '$100', note: 'For grade 12s: 15–20 photos, a 1–2 minute season video and a graduation poster' }
];

// Sold as projects to teams, coaches, schools and parent associations.
export const teamProducts = [
  { name: 'Team photo session', price: '$150–225' },
  { name: 'Team action photo collection', price: '$200–300' },
  { name: 'Team highlight video (2–3 min)', price: '$250–400' },
  { name: 'Tournament coverage', price: '$200–350' },
  { name: 'Senior night photography', price: '$150–250' },
  { name: 'Full season media package', price: '$450–700' }
];

// Booked services, quoted individually.
export const bookedServices = [
  { name: 'Athlete portraits', note: 'Media-day style portraits in uniform with team colours, outside game time.' },
  { name: 'Recruiting video', note: 'A longer highlight tape for post-secondary coaches, cut from games he has covered.' }
];

export const sports = [
  { name: 'Basketball', signature: 'Dramatic action composites and jump-shot reels' },
  { name: 'Volleyball', signature: 'Spike and block sequences, player spotlights' },
  { name: 'Badminton', signature: 'Jump-smash sequence posters' },
  { name: 'Soccer', signature: 'Goals, saves and celebration posters' },
  { name: 'Hockey', signature: 'Goalie saves and cinematic highlight clips' },
  { name: 'Football', signature: 'Big plays and senior-year player posters' }
];

export const DELIVERY_TIME = '3–5 business days';

// Options for the order / inquiry form. `id` is what the form and ?type= links use.
export const inquiryTypes = [
  { id: 'order', label: 'Order from a game gallery' },
  { id: 'portraits', label: 'Book athlete portraits' },
  { id: 'team', label: 'Team or school package' },
  { id: 'video', label: 'Highlight or recruiting video' },
  { id: 'removal', label: 'Photo removal request' },
  { id: 'other', label: 'Something else' }
];
