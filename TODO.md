# TODO: details still waiting on real info

All business details live in `src/config/site.ts`. Until they're filled in, the site shows a dashed "To be added" marker (or hides the feature).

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

- [x] Styling stations, shampoo stations and reception photos wired in (`src/data/photos.ts`)
- [ ] Higher-resolution originals if available. The current files are WhatsApp-compressed: styling 765x1024, shampoo 697x1024, reception only 384x512. They look fine on most screens but slightly soft on high-DPI displays. Aim for ~1600px on the long side; drop them in with the same file names and update `width`/`height`.

## Owner review

- [ ] Draft copy (search for `DRAFT COPY`): hero intro line, Welcome paragraph, Free Consultation blurb
- [ ] Category card summaries (`summary` in `src/data/services.ts`)
- [ ] Logo recreation (`src/components/Logo.tsx`), refined against the mockup. A professionally drawn vector from the original designer would be better if one exists.
- [ ] Check the social share image (`/og-image.png`) after the logo is final
