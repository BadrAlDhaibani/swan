# TODO: details still waiting on real info

All business details live in `content/site.json` (Pages CMS: "Business details & booking"). Until they're filled in, the site shows a dashed "To be added" marker (or hides the feature).

## Launch setup

- [x] Push the repo to GitHub and import it into Vercel (project `swan`, https://swan-neon.vercel.app, deploys on every push to `main`)
- [x] Connect the repo in Pages CMS
- [ ] Invite the owner to Pages CMS by email
- [ ] Point `swansalon.ca` at Vercel (Settings → Domains, then DNS at the registrar)

## Square Appointments

- [ ] `booking.url`: Square booking site link (Square Dashboard → Appointments → Online booking → Channels). **Until this or the embed code is set, booking buttons show Call / Text instead.**
- [ ] `booking.embedCode` (optional): Square's embed snippet, to book on the site's own `/book/` page
- [ ] Once the real embed code is in: test `/book/` on a phone and a laptop (only tested with a stand-in script so far)
- [ ] Optional: per-service or per-stylist Square links (category / stylist "Square booking link" in Pages CMS)

## Stylists

- [ ] Add stylists (name, role, photo, bio, specialties). The "Meet your stylists" section on the home page appears once there's at least one.

## Contact

- [ ] `phone`: display format, e.g. `(902) 555-0123`
- [ ] `phoneHref`: E.164 format, e.g. `+19025550123`. **The Call and Text buttons don't work until this is set.**
- [ ] `email` (or set to `""` to hide email everywhere)

## Location

- [ ] `address.street`
- [ ] `address.city`
- [ ] `address.province`
- [ ] `address.postalCode`
- [ ] `mapEmbedUrl`: Google Maps embed URL (map stays hidden until set)

## Hours

- [ ] Monday
- [ ] Tuesday
- [ ] Wednesday
- [ ] Thursday
- [ ] Friday
- [ ] Saturday
- [ ] Sunday

## Social (optional: each icon stays hidden until set)

- [ ] `socials.instagram`
- [ ] `socials.facebook`
- [ ] `socials.tiktok`

## Photos

- [x] Styling stations, shampoo stations and reception photos wired in (`content/photos.json`)
- [ ] Higher-resolution originals if available. The current files are WhatsApp-compressed: styling 765x1024, shampoo 697x1024, reception only 384x512. They look fine on most screens but slightly soft on high-DPI displays. Aim for ~1600px on the long side; upload them in Pages CMS under "Salon photos".

## Owner review

- [ ] Draft copy (search for `DRAFT COPY`): hero intro line, Welcome paragraph, Free Consultation blurb
- [ ] Category card summaries (`summary` in `content/services.json`)
- [ ] Optional service and category descriptions/photos (Pages CMS: "Services & prices")
- [ ] Booking page intro (`src/app/book/page.tsx`, marked `DRAFT COPY`)
- [ ] Logo recreation (`src/components/Logo.tsx`), refined against the mockup. A professionally drawn vector from the original designer would be better if one exists.
- [ ] Check the social share image (`/og-image.png`) after the logo is final
