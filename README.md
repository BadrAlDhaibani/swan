# Swan Salon & Skin website

Marketing site for **Swan Salon & Skin** (swansalon.ca). Built with Next.js (App Router), TypeScript and Tailwind CSS, hosted on Vercel. Every page is prerendered at build time; there is no database.

- **Booking** is handled entirely by **Square Appointments**. The site links to Square's booking flow or embeds Square's widget. Availability, appointments and client records all stay in Square.
- **Content** (business details, services and prices, stylists, photos) lives in JSON files under `content/`, which the owner edits in **Pages CMS**. Each save commits to GitHub and Vercel redeploys in about a minute.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
npm run build      # production build, same as Vercel runs
npm run lint       # checks the code
```

## Where things live

| What | File | Pages CMS section |
|---|---|---|
| Business details, hours, socials, map, **Square booking** | `content/site.json` | Business details & booking |
| Service menu and prices | `content/services.json` | Services & prices |
| Stylists ("Meet your stylists" on the home page) | `content/stylists.json` | Stylists |
| Salon photos on the home page | `content/photos.json` + `public/assets/photos/` | Salon photos |
| Pages CMS form layout | `.pages.yml` | |
| Booking logic (which link the buttons use) | `src/lib/booking.ts` | |
| Colours and fonts | `src/app/globals.css` (`@theme` block) and `src/app/layout.tsx` | |
| Logo | `src/components/Logo.tsx` (shapes in `src/components/logo-paths.ts`) | |
| Pages | `src/app/page.tsx` (home), `src/app/services/page.tsx`, `src/app/book/page.tsx`, `src/app/contact/page.tsx`, `src/app/not-found.tsx` | |

The TypeScript files `src/config/site.ts` and `src/data/*.ts` just load those JSON files and describe their shape. If you add a field to a JSON file, add it to the matching type and to `.pages.yml` too.

`reference/` holds reference material only (logo mockup, printed price list). It is outside `public/`, so it is never deployed.

## Connecting Square Appointments

Booking buttons appear in the header, the mobile menu, the sticky phone bar, the home page, the Services page (one per category), stylist cards, the Contact page and the footer. They all read from `booking` in `content/site.json`:

```json
"booking": {
  "url": "https://book.squareup.com/appointments/…",
  "embedCode": "<script src='https://square.site/appointments/buyer/widget/…/….js'></script>"
}
```

Both come from **Square Dashboard → Appointments → Online booking → Channels**.

| What's set | What "Book an Appointment" does |
|---|---|
| Nothing (or still `TODO…`) | Buttons fall back to **Call to Book** / **Text Us**, as before. `/book/` shows a "To be added" marker. |
| `url` only | Buttons go straight to Square's booking site (same tab, already mobile-friendly). |
| `embedCode` (with or without `url`) | Buttons go to our own `/book/` page, which shows Square's widget inside the site. If `url` is also set, `/book/` offers "Open booking in a new tab" as a fallback. |

Notes:

- Paste the **whole** embed snippet. Only scripts from Square's own domains (`square.site`, `squareup.com`) are accepted. Anything else is ignored, so the field can't be used to load other code.
- Square can also generate links for a single service or staff member. Put one in a category's **Square booking link** or a stylist's **Square booking link** in Pages CMS. If left empty, the main link is used.
- How the embed works: Square's script uses `document.write`, which doesn't work inside a React page. `src/components/SquareBookingWidget.tsx` therefore runs it in its own small frame and grows the frame to fit the widget. **Once the client's real embed code is in, check `/book/` on a phone and a laptop** (it was tested with a stand-in script).
- "Call Us" stays next to every booking button. "Text Us" stays in the mobile menu and on the Contact page.

## Owner editing with Pages CMS

[Pages CMS](https://pagescms.org) is a free editor that works directly on the GitHub repo. It has no server or database of its own.

One-time setup:

1. Push this repo to GitHub, and connect it to Vercel (see Deploying).
2. Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub and open this repository. The forms come from `.pages.yml`.
3. In the repo's Pages CMS settings, **invite the owner by email**. She signs in with a link; she doesn't need a GitHub account.

What she can do:

- **Services & prices**: add, remove and reorder categories and services; edit names, prices, descriptions and photos. The "From $X" on the home page cards is the lowest number in that category's prices, worked out automatically.
- **Stylists**: add a stylist with a photo, role, bio, specialties and an optional personal Square booking link. The "Meet your stylists" section appears on the home page once there's at least one.
- **Salon photos**: swap any of the three home page photos and adjust the focus point.
- **Business details & booking**: phone, email, address, hours, socials, map and the Square booking link/embed code.

Every save is a commit. Vercel rebuilds and the change is live in about a minute. Mistakes can be undone from the GitHub history.

### Rules the content follows

- A value starting with `TODO` shows on the site as a dashed **"To be added"** marker and is left out of search-engine data.
- An empty value hides the feature: an empty map link hides the map, an empty social link hides its icon, an empty description shows nothing.
- Phone numbers come in two forms: `phone` is how it's shown (`(902) 555-0123`), and `phoneHref` is used by the Call and Text buttons (`+19025550123`).
- Hours can be written any way (`9:00 am - 5:00 pm`, `Closed`). If they look like `9:00 am - 5:00 pm`, they're also added to Google's structured data.
- Prices are shown exactly as typed (`$50`, `$75+`, `From $85`, `Free`, `Consultation`).
- A service category's **Link name** (`id`) is used in links like `/services/#permanent-colour`. Avoid changing it once the site is live.

## Photos

Uploads from Pages CMS land in `public/assets/photos/`. Vercel resizes and compresses photos automatically, so large phone photos are fine, though about 1600px on the long side is plenty. Only images under `/assets/` are optimised (see `images.localPatterns` in `next.config.ts`).

Until a photo is set, a neutral placeholder with the same shape is shown, so nothing shifts when photos are added. Each photo has a description for screen readers; update it when the photo changes.

## Deploying (Vercel)

1. Push the repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo. It detects Next.js. No settings or environment variables needed.
3. **Settings → Domains**: add `swansalon.ca` and `www.swansalon.ca`, then add the DNS records Vercel shows at the domain registrar.
4. From then on, every push to `main` (including every Pages CMS save) deploys automatically.

**Plan:** Vercel's free Hobby plan is for non-commercial use only. A business site should be on **Pro**. Alternatively, Netlify's free tier allows commercial sites (build command `npm run build`, with its Next.js runtime).

## Good to know

- The © year in the footer is set when the site is built, so it updates on any redeploy.
- The social sharing image (`/og-image.png`), the favicon and the Apple touch icon are generated from the logo at build time.
- `sitemap.xml` and `robots.txt` are generated from `domain` in `content/site.json`.
- Copy marked `DRAFT COPY` in the page files is placeholder wording for the owner to review.
