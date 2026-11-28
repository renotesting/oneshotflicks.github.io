// Everything OneShot Flicks sells, in one place. Change a price or wording here and every
// page (and the order form) picks it up on the next build. Prices are introductory, in CAD.

export const PRICE_NOTE = 'Introductory prices in Canadian dollars. Prints and shipping are extra where noted.';

// Samuel covers each game either with the camera in photo mode or in video mode, never both at
// once, so photos and reels are separate lines. A game's preview link says which one it was.
export const COVERAGE_NOTE = 'I shoot each game either for photos or for video, not both, so I can give it my full attention. Your preview link tells you which one a game was.';

export const packageLines = [
  {
    id: 'photo',
    label: 'Photo',
    name: 'Action photos',
    intro: 'For games I cover with the camera in photo mode. Pick from a private, watermarked preview gallery.'
  },
  {
    id: 'video',
    label: 'Video',
    name: 'Highlight reels',
    intro: 'For games I film. Reels are cut from that footage, edited to licensed music with your athlete\'s name.'
  }
];

// Game-day packages, per athlete, chosen after the game. `line` matches packageLines.
export const packages = [
  {
    id: 'game-day',
    line: 'photo',
    name: 'Game Day',
    price: '$25',
    tagline: 'The easy way in',
    items: ['10–15 edited action photos of one athlete', 'Full-resolution and social-media sizes', 'Private download link']
  },
  {
    id: 'spotlight',
    line: 'photo',
    name: 'Athlete Spotlight',
    price: '$35',
    tagline: 'Most popular',
    featured: true,
    items: ['20–25 edited action photos', 'Full-resolution and social-media sizes', 'Private download link']
  },
  {
    id: 'premium',
    line: 'photo',
    name: 'Athlete Premium',
    price: '$50',
    tagline: 'The full set',
    items: ['Every keeper of your athlete, 30+ edited photos', 'Personalized digital athlete poster', 'Private download link']
  },
  {
    id: 'reel',
    line: 'video',
    name: 'Highlight Reel',
    price: '$40',
    tagline: 'Made for social',
    featured: true,
    items: ['30–45 second highlight reel', 'Vertical format for Instagram and TikTok', 'Athlete name and number title']
  },
  {
    id: 'reel-plus',
    line: 'video',
    name: 'Reel Plus',
    price: '$55',
    tagline: 'Longer cut',
    items: ['60 second highlight reel with slow motion', 'Vertical or landscape versions', 'Athlete name and number title']
  },
  {
    id: 'season-reel',
    line: 'video',
    name: 'Season Reel',
    price: '$85',
    tagline: 'Across games',
    items: ['60–90 second reel from up to 3 filmed games', 'Vertical or landscape versions', 'Great base for a recruiting tape']
  }
];

export const addOns = [
  { name: 'Single edited photo', price: '$8' },
  // { name: 'Athlete trading card', price: '$15', note: 'Name, number and sport on a collectible card design' },
  { name: 'Action sequence poster', price: '$35', note: '3–5 moments of one play combined into one image' },
  { name: 'Printed athlete poster', price: '$45–60' },
  { name: 'Senior athlete collection', price: '$100', note: 'For grade 12s: 15–20 photos and a 1–2 minute season video from photo and video games across the season, plus a graduation poster' }
];

// Sold as projects to teams, coaches, schools and parent associations.
export const teamProducts = [
  { name: 'Team photo session', price: '$150–225' },
  { name: 'Team action photo collection', price: '$200–300' },
  { name: 'Team highlight video (60–90 seconds)', price: '$150–250' },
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
