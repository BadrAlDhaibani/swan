import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { PriceList } from "@/components/PriceList";
import { BookingButtons } from "@/components/BookingButtons";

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
          <SectionHeading as="h1" eyebrow="The Menu" title="Services & Prices" />
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-espresso-soft">
            Prices are starting points and may vary with hair length, thickness, and the results you&apos;re
            after. Not sure what you need? Book a free consultation.
          </p>
          <p className="mt-4 text-espresso-soft">All colour services are done with Redken.</p>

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
          {services.map((cat) => (
            <section
              key={cat.id}
              id={cat.id}
              aria-labelledby={`${cat.id}-heading`}
              className="scroll-mt-28 rounded-sm border border-taupe/40 bg-cream px-5 py-10 sm:px-12 even:bg-sand/50"
            >
              <div className="text-center">
                <h2 id={`${cat.id}-heading`} className="font-display text-4xl">
                  {cat.title}
                </h2>
                {cat.note && <p className="eyebrow mt-2 text-bronze">{cat.note}</p>}
                <div className="gold-rule mx-auto mt-5 w-20" aria-hidden="true" />
              </div>
              <div className="mt-8">
                <PriceList items={cat.items} />
              </div>
            </section>
          ))}
        </Container>
      </div>

      <section className="border-t border-taupe/40 bg-sand/60 py-20" aria-labelledby="book-heading">
        <Container narrow className="text-center">
          <p className="eyebrow text-bronze">Ready when you are</p>
          <h2 id="book-heading" className="mt-3 font-display text-4xl sm:text-5xl">
            Book your appointment
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-espresso-soft">
            Call or text us to book, or to set up a free hair consultation.
          </p>
          <BookingButtons className="mt-9" align="center" />
        </Container>
      </section>
    </>
  );
}
