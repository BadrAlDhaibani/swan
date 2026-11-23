# Swan Salon & Skin website

Marketing site for **Swan Salon & Skin** (swansalon.ca). Built with Next.js (App Router), TypeScript and Tailwind CSS, exported as a plain static site. No backend, no database, no CMS. Booking is by phone call or text only.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
```

To preview the real static build:

```bash
npm run build      # writes the site to out/
npx serve out      # serves out/ at http://localhost:3000
```

`npm run lint` checks the code.

## Where things live

| What | File |
|---|---|
| Business details (phone, address, hours, socials, map) | `src/config/site.ts` |
| Service menu and prices | `src/data/services.ts` |
| Salon photos | `src/data/photos.ts` + `public/assets/photos/` |
| Colours and fonts | `src/app/globals.css` (`@theme` block) and `src/app/layout.tsx` |
| Logo | `src/components/Logo.tsx` (shapes in `src/components/logo-paths.ts`) |
| Pages | `src/app/page.tsx` (home), `src/app/services/page.tsx`, `src/app/contact/page.tsx`, `src/app/not-found.tsx` |

## Editing business details (`src/config/site.ts`)

Everything about the business is in this one file. Two rules:

- A value starting with `TODO` shows on the site as a dashed **"To be added"** marker and is left out of search-engine data. Replace it with the real value.
- An empty string `""` hides the feature completely. Leave `mapEmbedUrl` or a social link empty and the map or icon simply doesn't appear.

Phone numbers come in two forms:

```ts
phone: "(902) 555-0123",     // how it's shown on the page
phoneHref: "+19025550123",   // used for the Call and Text buttons (tel: and sms:)
```

Hours: write them however you like (`"9:00 am - 5:00 pm"`, `"Closed"`). If a time looks like `9:00 am - 5:00 pm`, it's also added to Google's structured data automatically.

Map: in Google Maps, find the salon, click **Share**, then **Embed a map**, and copy only the `src="..."` URL into `mapEmbedUrl`.

See `TODO.md` for the full list of details still missing.

## Editing services and prices (`src/data/services.ts`)

Each category has a list of items:

```ts
{ name: "Women's Haircut & Style", price: "$50", from: 50 },
{ name: "Special Occasion Styling", price: "$75+", from: 75 },
{ name: "Bridal Styling", price: "Consultation" },
```

- `price` is the text shown on the menu, exactly as you want it to read.
- `from` is the lowest number in that price. The home page uses it to show "From $X" on each category card (the lowest `from` in the category). Leave it out for "Free" or "Consultation".
- The category `id` is the link anchor (`/services/#permanent-colour`). Change it only if you also update links to it.

## Swapping photos

1. Put the image in `public/assets/photos/`, using a short kebab-case name (e.g. `styling-stations.jpg`). Export it at about 1600px on the long side, JPG quality ~80, to keep the site fast.
2. In `src/data/photos.ts`, set `src` to `"/assets/photos/styling-stations.jpg"` and set `width` and `height` to the image's real pixel size.

Until `src` is set, a neutral placeholder block with the same shape is shown, so nothing shifts when photos are added. Every photo has `alt` text in the same file; update it if the photo changes.

`public/assets/reference/` is for reference material only (logo mockup, printed price list). Nothing in it is used on the site, and a `postbuild` step deletes it from `out/` so it never gets uploaded.

## Deploying

`npm run build` creates the `out/` folder. That folder **is** the website: plain HTML, CSS, JS and images.

### cPanel

1. Run `npm run build`.
2. In cPanel, open **File Manager** and go to `public_html`.
3. Upload the **contents** of `out/` (not the `out` folder itself) into `public_html`. Easiest: zip the contents of `out/`, upload the zip, then use **Extract** in File Manager.
4. Make sure hidden files and the `_next` folder came across.
5. Visit https://swansalon.ca and check a few pages.

The 404 page works automatically on most cPanel (Apache) hosts. If it doesn't, add this line to a `.htaccess` file in `public_html`:

```
ErrorDocument 404 /404.html
```

When you update the site, rebuild and re-upload the contents of `out/`, replacing the old files.

### Netlify / Vercel

- **Netlify:** drag the `out/` folder onto app.netlify.com/drop, or connect the repo with build command `npm run build` and publish directory `out`.
- **Vercel:** import the repo; it detects Next.js and the static export automatically.

## Good to know

- The © year in the footer is set when the site is built. Rebuild once a year (or whenever you update anything).
- The social sharing image (`/og-image.png`), the favicon and the Apple touch icon are generated from the logo at build time.
- `sitemap.xml` and `robots.txt` are generated at build time from `site.domain`.
- Copy marked `DRAFT COPY` in the page files is placeholder wording for the owner to review.
