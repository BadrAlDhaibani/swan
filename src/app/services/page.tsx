import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { PriceList } from "@/components/PriceList";
import { BookingButtons } from "@/components/BookingButtons";
import { LogoMark } from "@/components/Logo";
import { BookingLink } from "@/components/BookingLink";
import { SalonPhoto } from "@/components/SalonPhoto";
import { ArrowIcon } from "@/components/Icons";
import { bookingHref, bookingHrefFor } from "@/lib/booking";

export const metadata = pageMetadata({
  title: "Services & Prices",
  description:
    "The full Swan Salon & Skin menu: haircuts and styling, Redken permanent colour, highlights and blonding, balayage, treatments and more. Free hair consultations.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20">
        <Container narrow className="text-center">
          <SectionHeading
            as="h1"
            eyebrow="The Menu"
            title={
              <>
                Services &amp; <em>Prices</em>
              </>
            }
          />
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-espresso-soft">
            Prices are starting points and may vary with hair length, thickness, and the results you&apos;re
            after. Not sure what you need? Book a free consultation.
          </p>
          <p className="mt-4 text-espresso-soft">All colour services are done with Redken.</p>
          <BookingButtons className="mt-9" align="center" />

          <nav aria-label="Service categories" className="mt-10">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {services.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-taupe/70 px-5 text-sm text-espresso transition-colors hover:border-gold hover:bg-sand"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
        <div data-booking-sentinel aria-hidden="true" />
      </section>

      <div className="pb-20 sm:pb-28">
        <Container narrow className="space-y-6">
          {services.map((cat, i) => {
            const photo = cat.photo?.trim();
            const href = bookingHrefFor(cat.bookingUrl);
            return (
              <section
                key={cat.id}
                id={cat.id}
                aria-labelledby={`${cat.id}-heading`}
                className="scroll-mt-28 rounded-sm border border-taupe/40 bg-cream px-5 py-10 sm:px-12 even:bg-sand/50"
              >
                {photo && (
                  <SalonPhoto
                    photo={{ label: cat.title, alt: "", src: photo }}
                    aspect="16 / 7"
                    className="mb-8"
                    sizes="(min-width: 768px) 672px, 90vw"
                  />
                )}
                <div className="text-center">
                  <span className="font-display text-xl text-gold italic" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 id={`${cat.id}-heading`} className="mt-2 font-display text-4xl">
                    {cat.title}
                  </h2>
                  {cat.note && <p className="eyebrow mt-2 text-bronze">{cat.note}</p>}
                  <div className="gold-rule mx-auto mt-5 w-20" aria-hidden="true" />
                  {cat.description && (
                    <p className="mx-auto mt-6 max-w-xl leading-relaxed text-espresso-soft">{cat.description}</p>
                  )}
                </div>
                <div className="mt-8">
                  <PriceList items={cat.items} />
                </div>
                {href && (
                  <div className="mt-8 text-center">
                    <BookingLink
                      href={href}
                      className="eyebrow inline-flex items-center gap-2 border-b border-gold pb-1 text-espresso hover:text-bronze"
                    >
                      Book {cat.title}
                      <ArrowIcon className="h-4 w-4" />
                    </BookingLink>
                  </div>
                )}
              </section>
            );
          })}
        </Container>
      </div>

      <section className="relative isolate overflow-hidden bg-espresso py-20 sm:py-24" aria-labelledby="book-heading">
        <LogoMark
          tone="mono"
          className="pointer-events-none absolute -right-20 -bottom-28 -z-10 h-[26rem] w-auto text-gold-light opacity-[0.07] sm:h-[34rem]"
        />
        <Container narrow className="text-center">
          <SectionHeading
            id="book-heading"
            tone="dark"
            eyebrow="Ready when you are"
            title={
              <>
                Book your <em>appointment</em>
              </>
            }
          />
          <p className="mx-auto mt-6 max-w-lg text-lg text-cream/80">
            {bookingHref
              ? "Book online in a few taps, or call or text us. Free hair consultations too."
              : "Call or text us to book, or to set up a free hair consultation."}
          </p>
          <BookingButtons tone="dark" className="mt-9" align="center" />
        </Container>
      </section>
    </>
  );
}
