import { site } from "@/config/site";
import { isSet } from "./placeholder";

/**
 * Online booking is handled entirely by Square Appointments. The site only
 * links to it (or embeds Square's widget); no booking data passes through us.
 *
 * Set in content/site.json -> booking:
 * - `embedCode`: the snippet from Square Dashboard > Appointments > Online
 *   booking > Channels > "Get embed code". Booking buttons then open /book/,
 *   which shows Square's widget on our own page.
 * - `url`: the Square booking site link. Used directly by booking buttons when
 *   there is no embed code, and as the "open in a new tab" link on /book/.
 * With neither set, booking buttons fall back to Call / Text.
 */

/** Hosts Square serves its booking widget script from. Anything else is ignored. */
const SQUARE_SCRIPT_HOSTS = ["square.site", "squareup.com", "app.squareup.com", "book.squareup.com"];

/** The widget script URL from a pasted Square embed code, or null if missing or not Square's. */
export function squareWidgetSrc(embedCode: string = site.booking.embedCode): string | null {
  const match = embedCode.match(/<script[^>]*\ssrc\s*=\s*["']([^"']+)["']/i);
  if (!match) return null;
  try {
    const url = new URL(match[1]);
    return url.protocol === "https:" && SQUARE_SCRIPT_HOSTS.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

/** A usable https booking link, or null for TODO/empty/malformed values. */
export function validBookingUrl(value: string | null | undefined): string | null {
  if (!isSet(value)) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export const squareBookingUrl = validBookingUrl(site.booking.url);
export const widgetSrc = squareWidgetSrc();

/** Where "Book an Appointment" goes, or null when online booking isn't set up yet. */
export const bookingHref: string | null = widgetSrc ? "/book/" : squareBookingUrl;

/** Booking link for a specific service category or stylist, falling back to the main one. */
export function bookingHrefFor(override?: string | null): string | null {
  return validBookingUrl(override) ?? bookingHref;
}

/** True for links that leave the site (Square's booking site). */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/** One-line "how to book" for descriptions, true to whether online booking is live. */
export const howToBook = bookingHref ? "Book online, or call or text." : "Call or text to book.";
