import { site } from "@/config/site";
import { isSet } from "./placeholder";
import { bookingHref, howToBook } from "./booking";

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** "9", "9:30", "9am", "5:30 pm" -> "09:00" / "17:30". Returns null if unparseable. */
function to24h(raw: string): string | null {
  const m = raw.trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?$/);
  if (!m) return null;
  let h = Number(m[1]);
  const min = m[2] ?? "00";
  const mer = m[3]?.replace(/\./g, "");
  if (mer === "pm" && h < 12) h += 12;
  if (mer === "am" && h === 12) h = 0;
  if (h > 23 || Number(min) > 59) return null;
  return `${String(h).padStart(2, "0")}:${min}`;
}

/** Builds openingHoursSpecification from entries like { days: "Monday", time: "9:00 am - 5:00 pm" }. */
function openingHours() {
  const specs: Record<string, string>[] = [];
  for (const { days, time } of site.hours) {
    if (!isSet(time) || !DAY_NAMES.includes(days)) continue;
    const parts = time.split(/\s*(?:-|–|\bto\b)\s*/i).filter(Boolean);
    if (parts.length !== 2) continue;
    const opens = to24h(parts[0]);
    const closes = to24h(parts[1]);
    if (!opens || !closes) continue;
    specs.push({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes });
  }
  return specs;
}

/** schema.org HairSalon data. Fields that are still placeholders are left out. */
export function hairSalonJsonLd() {
  const { street, city, province, postalCode } = site.address;
  const address: Record<string, string> = { "@type": "PostalAddress", addressCountry: "CA" };
  if (isSet(street)) address.streetAddress = street;
  if (isSet(city)) address.addressLocality = city;
  if (isSet(province)) address.addressRegion = province;
  if (isSet(postalCode)) address.postalCode = postalCode;

  const sameAs = Object.values(site.socials).filter(isSet);
  const hours = openingHours();
  const bookingUrl = bookingHref && new URL(bookingHref, site.domain).href;

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.domain}/#salon`,
    name: site.name,
    slogan: site.tagline,
    url: `${site.domain}/`,
    logo: `${site.domain}/apple-icon.png`,
    image: `${site.domain}/og-image.png`,
    description:
      `Hair salon offering haircuts and styling, Redken permanent colour, highlights, balayage and hair treatments. ${howToBook}`,
    ...(isSet(site.phoneHref) && { telephone: site.phoneHref }),
    ...(isSet(site.email) && { email: site.email }),
    ...(Object.keys(address).length > 2 && { address }),
    ...(hours.length > 0 && { openingHoursSpecification: hours }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(bookingUrl && {
      potentialAction: {
        "@type": "ReserveAction",
        target: { "@type": "EntryPoint", urlTemplate: bookingUrl },
        result: { "@type": "Reservation", name: "Salon appointment" },
      },
    }),
  };
}
