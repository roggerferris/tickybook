# TickyBook Website

A fast, animated marketing site for TickyBook (flights, visas, holiday packages),
built with React + Vite + Tailwind CSS v4 + Framer Motion.

Tour packages, promo posters, and all contact details are **not hardcoded** —
they're read from JSON files at runtime. The easiest way to edit them is the
built-in [Owner Panel](#owner-panel-visual-editor--publishes-live), which
saves changes straight to the live site. You can also hand-edit these JSON
files directly via Hostinger's File Manager if you ever prefer that — the
site doesn't care which way a file gets updated.

## Project structure

```
website/
├─ public/                  ← everything here is copied as-is into the final build
│  ├─ data/
│  │  ├─ config.json         ← brand info, phone/WhatsApp/email, locations, homepage stats
│  │  ├─ tours.json          ← holiday package cards
│  │  └─ offers.json         ← promo poster carousel
│  └─ assets/img/
│     ├─ brand/logo.png      ← site logo
│     ├─ offers/              ← poster images used by offers.json
│     └─ tours/               ← optional real photos for tour cards
├─ src/                     ← React source code (components, styles)
└─ dist/                    ← created by `npm run build`, this is what you upload to Hostinger
```

## Editing content (no rebuild needed once deployed)

Because the app fetches `/data/*.json` at runtime, you can edit these files
directly through Hostinger's File Manager (or FTP) after the site is live,
and changes appear on refresh — no build step required.

### Adding/editing a tour package — `public/data/tours.json`

Each entry looks like:

```json
{
  "id": "thailand-bangkok-pattaya",
  "featured": true,
  "country": "Thailand",
  "title": "Bangkok & Pattaya",
  "duration": "4 Nights / 5 Days",
  "tagline": "Floating markets, coral islands and dazzling night shows",
  "image": "",
  "gradient": ["#7c3aed", "#f5a623"],
  "icon": "waves",
  "highlights": ["Point one", "Point two", "Point three"],
  "priceNote": "Enquire for best price"
}
```

- Leave `"image": ""` to show a nice gradient card (colors from `gradient`) —
  useful until you have real photos.
- To use a real photo instead: drop the image in `public/assets/img/tours/`
  and set `"image": "/assets/img/tours/your-file.jpg"`.
- `icon` can be `waves`, `mountain`, `building-2`, or `plane`. To add a new
  icon, ask a developer to register it in `src/lib/icons.js` (one line).
- `featured: true` shows a "Popular" badge on the card.
- Just add or remove whole `{ ... }` objects to add/remove packages — the
  grid updates automatically.

### Adding/editing a special fare — `public/data/fares.json`

This powers the "Special Ticket Fares" list — the section for fares that
change often (e.g. seasonal Gulf or holiday-route deals).

```json
{
  "id": "kochi-dubai-oneway",
  "active": true,
  "featured": true,
  "origin": "Kochi",
  "originCode": "COK",
  "destination": "Dubai",
  "destinationCode": "DXB",
  "tripType": "One-way",
  "currency": "₹",
  "price": 8999,
  "validTill": "2026-08-31",
  "note": "Taxes included, limited seats"
}
```

- `tripType` is `"One-way"` or `"Round-trip"`.
- `featured: true` highlights the row and adds a "Hot Deal" tag.
- `active: false` hides a fare without deleting it (handy once it expires).
- `validTill` is a plain `YYYY-MM-DD` date, shown as e.g. "31 Aug 2026".
- Add or remove whole `{ ... }` objects to add/remove fares — order in the
  file is the order shown on the site.

### Adding/editing an offer poster — `public/data/offers.json`

This powers the "Latest Offers" carousel (e.g. the Dubai Visa flyer).

```json
{
  "id": "dubai-visa-30-60",
  "active": true,
  "title": "Dubai Visa Available",
  "subtitle": "30 & 60 Day Tourist Visa — Fast, Reliable, Hassle-Free",
  "image": "/assets/img/offers/dubai-visa-1.jpg",
  "cta": "Apply Now",
  "whatsappMessage": "Hi TickyBook, I'd like to apply for a Dubai Tourist Visa."
}
```

- To swap a poster: upload the new image to `public/assets/img/offers/` and
  update the `image` path (or just overwrite the existing file with the same
  name).
- Set `"active": false` to hide an offer without deleting it.
- `whatsappMessage` is the pre-filled text a customer sends when they tap the
  CTA button.
- Poster images look best as portrait flyers (like the existing ones) since
  they're shown uncropped.

### Site-wide info — `public/data/config.json`

Phone number, WhatsApp number, email, office locations, and the homepage
stats strip all live here. Update once and it updates everywhere (navbar,
hero, footer, WhatsApp links, contact section).

## Owner Panel (visual editor — publishes live)

There's a hidden "Owner" link in the footer, next to the copyright line
(styled very faint on purpose — casual visitors won't notice it, but it's
there). Clicking it prompts for a username/password and, once logged in,
opens a panel to edit tour packages, fares, offer posters, and site info.

**Changes save straight to the live site** — click "Save & Publish" on a
tab (or "Choose & Upload Image" for a photo) and it writes directly to
`public_html/...` on Hostinger. No downloading files or using File Manager.

This works because of a small companion backend — see
[`../backend/README.md`](../backend/README.md). That service:

- Checks the owner password **server-side** (a real login, not a client-side
  trick) and issues a short-lived session token.
- Connects to your Hostinger account over FTP to write the updated
  JSON/images the moment you click Save.

For this to work, the site needs to know where that backend is running:

- Set `VITE_API_BASE_URL` in `.env` (see `.env.example`) to the backend's
  deployed URL before running `npm run build` for production.
- The backend's `ALLOWED_ORIGIN` env var must include this site's exact
  live URL, or the browser will block the requests (CORS).

**Changing the owner password:** this now lives in the backend, not here —
see the backend README's "Environment variables" section
(`ADMIN_USERNAME` / `ADMIN_PASSWORD_HASH`).

## Running locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` (or the port Vite reports).

## Building for production

Before building, make sure `.env` has `VITE_API_BASE_URL` set to your
**deployed** backend URL (not localhost) — see the Owner Panel section
above and `backend/README.md`.

```bash
npm run build
```

This creates a `dist/` folder containing the finished static site
(HTML/CSS/JS + everything from `public/`, including `data/` and `assets/`).

## Deploying to Hostinger

1. Run `npm run build` locally (with `VITE_API_BASE_URL` pointed at the
   deployed backend).
2. Log in to Hostinger → **hPanel → File Manager** (or use an FTP client).
3. Open your domain's web root (usually `public_html`).
4. Delete any placeholder files already there (e.g. default `index.html`).
5. Upload **everything inside `dist/`** (not the `dist` folder itself) into
   `public_html`, so `index.html` sits directly in `public_html`.
6. Visit your domain — the site should load immediately.

After that, to update tours/offers/contact info, just edit the corresponding
file under `public_html/data/` (or replace an image under
`public_html/assets/img/...`) directly in File Manager. No rebuild or
re-upload of the rest of the site is needed for content changes — only run
the build-and-upload steps again if you change the site's design or code.
