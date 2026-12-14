# TODO: details still waiting on real info

All business details live in `content/site.json` (Pages CMS: "Business details & booking"). Until they're filled in, the site shows a dashed "To be added" marker (or hides the feature).

## Launch setup

- [x] Push the repo to GitHub and import it into Vercel (project `swan`, https://swan-neon.vercel.app, deploys on every push to `main`)
- [x] Connect the repo in Pages CMS
- [ ] Invite the owner to Pages CMS by email
- [ ] Point `swansalon.ca` at Vercel (Settings → Domains, then DNS at the registrar)

## Square Appointments

- [x] Online booking enabled in Square; `booking.url` set (booking buttons now go straight to Square's booking site)
- [ ] **Add the real services in Square** (Services & items → Service library) and delete Square's "Haircut (example service)". Right now that placeholder is the only thing clients can book.
- [ ] Optional: turn on "Search engine visibility" in Square (Appointments → Online booking → Channels) so Google lists the Square booking page too
- [ ] `booking.embedCode` (optional): Square's embed snippet, to book on the site's own `/book/` page. Square's "Add your booking flow to an existing site" page was still asking to enable online booking when last checked, so it may need another look.
- [ ] Once a real embed code is in: test `/book/` on a phone and a laptop (only tested with a stand-in script so far)
- [ ] Optional: per-service or per-stylist Square links (category / stylist "Square booking link" in Pages CMS)

## Stylists

- [ ] Add stylists (name, role, photo, bio, specialties). The "Meet your stylists" section on the home page appears once there's at least one.

## Contact, location and hours

- [x] Phone, email, address (incl. postal code) and hours, all taken from the Square location settings
- [ ] `mapEmbedUrl`: Google Maps embed URL (map stays hidden until set)

## Social (optional: each icon stays hidden until set)

- [ ] `socials.instagram`
- [ ] `socials.facebook`
- [ ] `socials.tiktok`

## Photos

- [x] Styling stations, shampoo stations and reception photos wired in (`content/photos.json`)
- [ ] Higher-resolution originals if available. The current files are WhatsApp-compressed: styling 765x1024, shampoo 697x1024, reception only 384x512. They look fine on most screens but slightly soft on high-DPI displays. Aim for ~1600px on the long side; upload them in Pages CMS under "Salon photos".

## Owner review

- [ ] FAQ answers to get from the owner: walk-ins, cancellation policy, running late, payment methods, colour patch test, parking (Pages CMS → FAQ). Each shows a "To be added" marker on the home page until filled in; empty an answer to hide that question.
- [ ] Draft copy (search for `DRAFT COPY`): hero intro line, Welcome paragraph, Inside the Salon line, Free Consultation blurb. All rewritten to be short and factual.
- [ ] Category card summaries (`summary` in `content/services.json`)
- [ ] Optional service and category descriptions/photos (Pages CMS: "Services & prices")
- [ ] Booking page intro (`src/app/book/page.tsx`, marked `DRAFT COPY`)
- [x] Logo traced into SVG from the client's logo (`reference/logo.png` → `src/components/logo-paths.ts`, `public/logo.svg`). Reads "SWAN / SALON" as on the client's file. A professionally drawn vector from the original designer would still be better if one exists.
- [ ] Confirm with the owner that the logo drops "& Skin" while the business name (page titles, metadata) stays "Swan Salon & Skin"
- [ ] Check the social share image (`/og-image.png`) after the logo is final
