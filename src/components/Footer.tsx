import Link from "next/link";
import { site } from "@/config/site";
import { bookingHref } from "@/lib/booking";
import { BookingLink } from "./BookingLink";
import { Logo } from "./Logo";
import { AddressBlock } from "./AddressBlock";
import { HoursList } from "./HoursList";
import { EmailLine, PhoneLine } from "./PhoneLine";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    // Extra bottom padding on phones so the sticky Call / Text bar never covers content.
    <footer className="border-t border-gold-light/15 bg-espresso pb-24 text-cream md:pb-0">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Swan Salon & Skin, home" className="inline-block rounded-sm text-gold-light">
              <Logo tone="mono" className="h-20 w-auto" />
            </Link>
            <p className="mt-6 font-display text-xl text-cream/90 italic">
              {site.tagline.split("•").map((part, i) => (
                <span key={part} className="whitespace-nowrap">
                  {i > 0 && <span className="mx-2 text-gold-light" aria-hidden="true">&bull;</span>}
                  {part.trim()}{" "}
                </span>
              ))}
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-gold-light">Visit</h2>
            <div className="mt-4 text-cream/90">
              <AddressBlock dark />
            </div>
          </div>

          <div>
            <h2 className="eyebrow text-gold-light">Hours</h2>
            <div className="mt-4 text-cream/90">
              <HoursList dark />
            </div>
          </div>

          <div>
            <h2 className="eyebrow text-gold-light">Book</h2>
            <ul className="mt-4 space-y-3 text-cream/90">
              {bookingHref && (
                <li>
                  <BookingLink href={bookingHref} className="underline-offset-4 hover:underline">
                    Book online
                  </BookingLink>
                </li>
              )}
              <li>
                <PhoneLine dark />
              </li>
              {site.email.trim() !== "" && (
                <li>
                  <EmailLine dark />
                </li>
              )}
            </ul>
            <SocialLinks dark className="mt-6" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-sm text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}
          </p>
          <nav aria-label="Footer">
            <ul className="flex gap-6">
              <li>
                <Link href="/services/" className="inline-block py-3 hover:text-cream sm:py-1">
                  Services &amp; Prices
                </Link>
              </li>
              {bookingHref && (
                <li>
                  <BookingLink href={bookingHref} className="inline-block py-3 hover:text-cream sm:py-1">
                    Book
                  </BookingLink>
                </li>
              )}
              <li>
                <Link href="/contact/" className="inline-block py-3 hover:text-cream sm:py-1">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
