import type { CSSProperties } from "react";
import { stylists } from "@/data/stylists";
import { bookingHrefFor } from "@/lib/booking";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { SalonPhoto } from "./SalonPhoto";
import { BookingLink } from "./BookingLink";
import { ArrowIcon } from "./Icons";

/** Keeps a small team centred instead of leaving empty columns. */
const columns: Record<number, string> = {
  1: "mx-auto max-w-sm",
  2: "mx-auto max-w-3xl sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
};

/** "Meet the Team" cards. Renders nothing until a stylist is added to content/stylists.json. */
export function TeamSection() {
  if (stylists.length === 0) return null;

  return (
    <section className="py-20 sm:py-28" aria-labelledby="team-heading">
      <Container>
        <div data-reveal>
          <SectionHeading
            id="team-heading"
            eyebrow="Our Team"
            title={
              <>
                Meet your <em>stylists</em>
              </>
            }
          />
        </div>

        <ul className={`mt-14 grid gap-x-8 gap-y-14 ${columns[Math.min(stylists.length, 3)]}`}>
          {stylists.map((stylist, i) => {
            const href = bookingHrefFor(stylist.bookingUrl);
            const specialties = stylist.specialties?.filter((s) => s.trim()) ?? [];
            return (
              <li
                key={stylist.name}
                data-reveal
                className="flex flex-col text-center"
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}
              >
                <SalonPhoto
                  photo={{
                    label: stylist.name,
                    alt: `${stylist.name}, ${stylist.role || "stylist"}`,
                    src: stylist.photo?.trim() || null,
                  }}
                  shape="arch"
                  aspect="4 / 5"
                  className="mx-auto w-full max-w-xs"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                />
                <h3 className="mt-6 font-display text-[1.7rem] leading-tight">{stylist.name}</h3>
                {stylist.role && <p className="eyebrow mt-2 text-bronze">{stylist.role}</p>}
                {stylist.bio && (
                  <p className="mx-auto mt-4 max-w-sm flex-1 leading-relaxed text-espresso-soft">{stylist.bio}</p>
                )}
                {specialties.length > 0 && (
                  <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Specialties">
                    {specialties.map((s) => (
                      <li key={s} className="rounded-full border border-taupe/60 px-3 py-1 text-sm text-espresso-soft">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                {href && (
                  <BookingLink
                    href={href}
                    className="eyebrow mx-auto mt-6 inline-flex items-center gap-2 border-b border-gold pb-1 text-espresso hover:text-bronze"
                  >
                    Book with {stylist.name.split(" ")[0]}
                    <ArrowIcon className="h-4 w-4" />
                  </BookingLink>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
