# OneShot Flicks website

High-school sports photo and video in Calgary: game-day galleries, highlight reels, athlete portraits, team packages and recruiting video. It's a static [Astro](https://astro.build) site hosted free on GitHub Pages, with no server of its own:

- **Order and contact form:** sent through [Formspree](https://formspree.io), which emails each order, booking or photo removal request.
- **Newsletter:** a signup form hosted by [Brevo](https://www.brevo.com), embedded on `/subscribe`. Brevo stores subscribers, sends the newsletters and handles unsubscribes.
- **Live chat:** a WhatsApp click-to-chat button.
- **Payment:** Interac e-transfer, arranged by email after an order. Nothing is paid on the site.

## Running locally

Requires Node.js 22.23.4 or newer.

```bash
npm install
```

```bash
npm run dev
```

The site runs at http://localhost:4321. To check the production build:

```bash
npm run build
```

```bash
npm run preview
```

## Configuration

Copy `.env.example` to `.env` for local builds. For the live site, open the repository's **Settings → Secrets and variables → Actions**, choose the **Variables** tab and add each one with **New repository variable**. Direct link: https://github.com/renotesting/oneshotflicks.github.io/settings/variables/actions. Values are read at build time, so rebuild (or restart `npm run dev`) after changing them; on GitHub, re-run the deploy from the **Actions** tab.

Everything here is visible to visitors in the built site, so never put a password or secret key in these settings.

| Variable                     | What it does                                                                                                                                            | Example                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `PUBLIC_FORMSPREE_FORM_ID`   | Formspree form ID, the part after `/f/` in the form endpoint. Empty shows Instagram and other links instead of the order form                           | `xyzabcd`                             |
| `PUBLIC_RECAPTCHA_SITE_KEY`  | Google reCAPTCHA v2 checkbox **site** key, shown on the order form. The secret key goes only in Formspree. Leave empty if reCAPTCHA is off for the form | `6Lc...`                              |
| `PUBLIC_NEWSLETTER_FORM_URL` | Brevo hosted signup form link, `https://` only. Empty shows "signup opens soon"                                                                         | `https://xxxx.sibforms.com/serve/...` |
| `PUBLIC_WHATSAPP_NUMBER`     | WhatsApp number with country code, digits only. Empty hides the chat button                                                                             | `1403xxxxxxx`                         |
| `PUBLIC_GTM_ID`              | Optional Google Tag Manager ID                                                                                                                          | `GTM-XXXX`                            |
| `PUBLIC_GA_ID`               | Optional Google Analytics ID                                                                                                                            | `G-XXXX`                              |

`SITE` and `BASE_PATH` are set by the deploy workflow from GitHub Pages itself; don't add them as variables.

### Setting up Formspree

1. Sign up at formspree.io with the email address that should receive orders (a parent's address works well), and confirm it.
2. Create a new form. Its endpoint looks like `https://formspree.io/f/xyzabcd`; the ID is `xyzabcd`.
3. Under the form's settings, restrict it to the site's domain so other sites can't use it.

Each message arrives with a subject such as "Order from a game gallery from …" or "REMOVAL REQUEST from …". The free plan has a monthly submission limit; check Formspree's current plans.

#### reCAPTCHA on the order form

With reCAPTCHA on, Formspree rejects messages sent from the page's script unless the form uses your own reCAPTCHA key (available on the free plan):

1. At https://www.google.com/recaptcha/admin, create a key of type **reCAPTCHA v2 → "I'm not a robot" Checkbox**. Add the site's domain and, for local testing, `localhost`.
2. In Formspree, open the form's **Settings**, keep CAPTCHA on, choose **Adjust settings → Custom reCAPTCHA** and paste the **secret key**.
3. Put the **site key** in `PUBLIC_RECAPTCHA_SITE_KEY`. Only the site key is public.

### Setting up the Brevo newsletter

1. Sign up at brevo.com and create a contact list for the newsletter.
2. Add a sender. Brevo rejects free-mail senders such as `@gmail.com` or `@hotmail.com`, so either use an address on your own domain (after authenticating it under **Senders, Domains & Dedicated IPs → Domains**) or Brevo's free sending domain until you have one.
3. Under **Marketing → Forms**, create a subscription form that adds people to that list. On its **Settings - Confirmations** step choose **Double confirmation email**, which Canada's anti-spam law (CASL) expects for consent.
4. On the **Share** step, save and publish, then copy the form's shared link (the hosted page, not the embed code). That's `PUBLIC_NEWSLETTER_FORM_URL`.
5. Test with a new address: a contact is only added after the link in the confirmation email is clicked.
6. Send newsletters from **Campaigns**. Every campaign must include an unsubscribe link and a mailing address (CASL).

## Pages

- `/` — home: portfolio, the six sports, packages, how ordering works, about Samuel
- `/packages` — full catalogue: packages, keepsake add-ons, team projects, portraits and recruiting video
- `/families` — for parents: school permission, consent forms A and B, privacy, licence, photo removal
- `/contact` — order and booking form. Links can preselect it: `?type=order&package=spotlight`, `?type=team`, `?type=portraits`, `?type=video`, `?type=removal`
- `/subscribe` — newsletter signup

## Editing content

- **Prices, packages, add-ons, sports and form options:** [src/data/catalogue.js](src/data/catalogue.js). Every page and the order form read from it.
- **Business details** (name, tagline, location, email, Instagram and other links): [src/site.js](src/site.js). An empty link is hidden everywhere.
- **Portfolio photos:** replace the placeholders in `src/assets/portfolio/` and edit the list in [src/components/Portfolio.astro](src/components/Portfolio.astro). Only use photos with marketing consent (form B), and never name an athlete in captions or alt text.
- **Hero photo:** replace `src/assets/hero.jpg` (it's also the default social-share image).
- **Policies and wording:** [src/pages/families.astro](src/pages/families.astro) and the "Good to know" list in [src/pages/packages.astro](src/pages/packages.astro).
- **Look:** the colour and font tokens at the top of [src/styles/global.css](src/styles/global.css).
- **WhatsApp greeting:** `GREETING` in [src/scripts/whatsapp.js](src/scripts/whatsapp.js).

To hide something in `.astro` markup without deleting it, wrap it in `{/* ... */}`; in the code between the `---` lines, use `//`.

## Before taking paid orders

The site describes these, so they need to be true before launch. They're done off the site:

- [ ] Written approval from the school's athletic director or principal: commercial shooting, selling to families, shooting positions, visiting teams, use of school names and logos. CBE schools have their own third-party consent process; other boards (such as Calgary Catholic) have their own policies.
- [ ] For tournaments, check with the organizer: ASAA events need the school to confirm FOIP consent, and some venues have an exclusive official photographer.
- [ ] Consent forms ready: **form A** (photography and private sales, required to order) and **form B** (marketing, optional). Parent or guardian signs for under-18s.
- [ ] Customer terms: personal-use licence, delivery time (3–5 business days), the 7-day re-edit promise, refunds.
- [ ] City of Calgary business licence for paid photography and videography (a parent should confirm how a minor applies), plus home-business rules.
- [ ] Liability and equipment insurance, and any venue requirements.
- [ ] Private, watermarked gallery tool and secure backups of originals.
- [ ] E-transfer account and simple receipts; keep records of sales and expenses (GST registration is only required above $30,000 a year).
- [ ] Licensed music source for highlight reels.

## Deployment

[.github/workflows/deploy.yml](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages on every push to `master`, or when run by hand from the **Actions** tab.

First time:

1. In **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Add the repository variables from the table above.
3. Push to `master` and follow the run in the **Actions** tab.

The workflow reads the address from Pages, so links work without code changes. Whenever the custom domain changes, re-run the deploy from the **Actions** tab, or the site keeps the old address in its links.

### Domain

The site lives at **https://www.oneshotflicks.ca**, set in the **Custom domain** box under **Settings → Pages**. Without it, the repository would be served under the account's main domain (`www.renofitness.ca/oneshotflicks.github.io/`), because the `renotesting` account's user site has its own custom domain.

DNS is at Porkbun (registered with email forwarding). The records the site needs:

| Host      | Type  | Answer                                                                                                    |
| --------- | ----- | --------------------------------------------------------------------------------------------------------- |
| `www`     | CNAME | `renotesting.github.io`                                                                                   |
| _(blank)_ | A     | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (four records)                 |
| _(blank)_ | AAAA  | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (four records) |

GitHub's error page may suggest pointing `www` at `www.renofitness.ca`. Use `renotesting.github.io` instead, which is what GitHub's documentation says and keeps this site independent of RenoFitness's DNS.

Porkbun's parking records (`ALIAS` and `CNAME` pointing to `pixie.porkbun.com`) must stay deleted. Leave the MX and `v=spf1` TXT records (email forwarding) and the Brevo records (`brevo-code` TXT, `brevo1`/`brevo2._domainkey` CNAMEs, `_dmarc` TXT) in place. In Porkbun's **Host** field, type only the part before the domain; Porkbun adds `oneshotflicks.ca` itself.

After a DNS change, **Check again** under Settings → Pages; GitHub then issues the HTTPS certificate, which can take up to a day, and **Enforce HTTPS** can be turned on once it's ready.

## License

ISC
