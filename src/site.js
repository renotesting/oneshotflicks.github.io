// Business details used across the site. Edit these, then rebuild.
// Leave a link empty ('') to hide it everywhere.
export const site = {
  name: 'OneShot Flicks',
  // First name only: the site never shows Samuel's surname or school.
  owner: 'Samuel',
  tagline: 'High-school sports photo and video in Calgary.',
  location: 'Calgary, AB',
  // Public contact email shown in the footer (Formspree delivers form messages separately).
  email: '',
  instagram: 'https://www.instagram.com/oneshotflicks/',
  facebook: '',
  tiktok: '',
  // Used in the copyright line.
  since: 2026,
  // Website design credit in the footer. Add a url to make the name a link.
  designer: { name: 'Reno Studio Inc.', url: 'https://www.renofitness.ca' }
};

// Prefixes a site path with the base path, so links work at both
// https://<account>.github.io/<repo>/ and a custom domain.
export function link(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
