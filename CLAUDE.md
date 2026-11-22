# OneShot Flicks

Website for Samuel's high-school sports photo and video business in Calgary (basketball, volleyball, badminton, soccer, hockey, football). Static Astro site on GitHub Pages with no backend: orders and contact go to Formspree, the newsletter is a hosted Brevo form, live chat is a WhatsApp link, and payment is Interac e-transfer arranged by email.

Built on the same architecture as the sibling `renotesting.github.io` (RenoFitness) site, but with its own "darkroom" visual theme. Don't bring RenoFitness styling over.

## Commands
- `npm install` — install dependencies
- `npm run dev` — Astro dev server at http://localhost:4321
- `npm run build` — build the site into `dist/`
- `npm run preview` — serve the built `dist/` locally
- No test framework configured yet

## Stack
- Node.js (>=22.23.4), plain JavaScript (no TypeScript)
- Astro 7 static build with Preact islands for the order form and mobile menu
- GitHub Pages via `.github/workflows/deploy.yml` on push to `master`

## Layout
- `src/data/catalogue.js` — packages, prices, add-ons, team products, sports and form options; the single source for every page and the form
- `src/site.js` — business details and the `link()` helper
- `src/pages/` — `/`, `/packages`, `/families`, `/contact`, `/subscribe`, 404
- `src/components/`, `src/layouts/`, `src/styles/global.css` (theme tokens at the top), `src/assets/` (images, processed by `<Image>`)
- `src/scripts/` — `formspree.js`, `recaptcha.js`, `newsletter.js`, `whatsapp.js`, `validation.js`
- `static/` — copied as-is (favicon, `.nojekyll`)

## Base path
The repo is a project site under the `renotesting` account, so it may be served from `/oneshotflicks.github.io/`. The workflow sets `SITE` and `BASE_PATH` from `actions/configure-pages`. Every internal link must go through `link()` from `src/site.js` (or be a same-page `#hash`); never hard-code `href="/..."`.

## Privacy rules (athletes are mostly minors)
- Show Samuel's first name only: no surname, school or grade anywhere on the site.
- Never name an athlete in page text, captions or alt text; describe the moment instead.
- Portfolio photos need the optional marketing consent (form B).
- Keep the photo removal route (`/contact?type=removal`) linked from the footer and `/families`.

## Environment variables
All are read at build time and end up in the public site, so none may hold a secret. Template: `.env.example`. For the live site they're GitHub repository variables passed in by the workflow. A new one goes in `.env.example`, the README table and the workflow. Each `PUBLIC_*`-driven feature must still render sensibly when its value is empty.
