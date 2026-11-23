import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { photos } from "@/data/photos";
import { startingPrice } from "@/lib/services";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { BookingButtons } from "@/components/BookingButtons";
import { SalonPhoto } from "@/components/SalonPhoto";
import { SectionHeading } from "@/components/SectionHeading";
import { AddressBlock } from "@/components/AddressBlock";
import { HoursList } from "@/components/HoursList";
import { PhoneLine } from "@/components/PhoneLine";
import { MapEmbed, hasMap } from "@/components/MapEmbed";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata = pageMetadata({
  title: `${site.name} | Hair Salon, Colour & Styling`,
  description:
    "A calm, welcoming hair salon for haircuts, styling, Redken colour, highlights, balayage and treatments. Free hair consultations. Call or text to book.",
  path: "/",
  absoluteTitle: true,
});

const taglineParts = site.tagline.split("•").map((s) => s.trim());

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <Container className="grid items-center gap-12 pt-8 pb-16 md:grid-cols-2 md:gap-10 md:pt-12 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div className="text-center md:text-left">
            <h1>
              <Logo className="text-[2.9rem] sm:text-[4rem] lg:hidden!" />
              <Logo layout="inline" className="hidden! text-[4.5rem] lg:inline-flex! xl:text-[5rem]" />
            </h1>

            <p className="eyebrow mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[0.68rem] tracking-[0.2em] text-bronze sm:text-xs sm:tracking-[0.28em] md:justify-start md:text-[0.68rem] md:tracking-[0.2em] lg:text-xs lg:tracking-[0.28em]">
              {taglineParts.map((part, i) => (
                <span key={part} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />}
                  {part}
                </span>
              ))}
            </p>

            <div className="gold-rule mx-auto mt-8 w-28 md:mx-0" aria-hidden="true" />

            {/* DRAFT COPY: for the owner to review. */}
            <p className="mx-auto mt-8 max-w-md font-display text-2xl leading-snug text-espresso italic sm:text-[1.75rem] md:mx-0">
              A calm, welcoming salon for cuts, colour and care, made around you.
            </p>

            <BookingButtons className="mt-10 justify-center md:justify-start" align="center" />
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div
              className="absolute -inset-3 -z-10 hidden rounded-t-[999px] border border-gold/40 sm:block"
              aria-hidden="true"
            />
            <SalonPhoto
              photo={photos.stylingStations}
              shape="arch"
              aspect="3 / 4"
              priority
              sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 90vw"
            />
          </div>
        </Container>
        <div data-booking-sentinel aria-hidden="true" />
      </section>

      {/* ---------- Intro ---------- */}
      <section className="bg-sand/60 py-20 sm:py-28">
        <Container narrow className="text-center">
          <div data-reveal>
            <SectionHeading eyebrow="Welcome" title="A quiet moment, made for you" />
            {/* DRAFT COPY: for the owner to review. Keep it modest and true. */}
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-espresso-soft sm:text-xl">
              Every visit starts with a conversation about you: your hair, your routine and the look you
              have in mind. From a fresh cut to rich, lasting colour with Redken, we take our time to get it
              right in a warm, relaxed space. You leave looking good, feeling beautiful, and still entirely you.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- Featured services ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="services-heading">
        <Container>
          <div data-reveal>
            <p className="eyebrow text-center text-bronze">Services</p>
            <h2 id="services-heading" className="mt-3 text-center font-display text-4xl sm:text-5xl">
              Cuts, colour &amp; care
            </h2>
            <div className="gold-rule mx-auto mt-6 w-24" aria-hidden="true" />
          </div>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((cat, i) => {
              const from = startingPrice(cat);
              return (
                <li key={cat.id} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}>
                  <Link
                    href={`/services/#${cat.id}`}
                    className="group flex h-full flex-col rounded-sm border border-taupe/50 bg-cream p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_30px_-12px_rgba(58,45,36,0.18)]"
                  >
                    <h3 className="font-display text-[1.7rem] leading-tight">{cat.title}</h3>
                    {cat.note && <p className="eyebrow mt-2 text-bronze">{cat.note}</p>}
                    <p className="mt-4 flex-1 leading-relaxed text-espresso-soft">{cat.summary}</p>
                    <div className="mt-8 flex items-end justify-between border-t border-taupe/40 pt-5">
                      {from !== undefined && (
                        <p className="text-espresso-soft">
                          <span className="eyebrow mr-2">From</span>
                          <span className="font-display text-3xl text-espresso">${from}</span>
                        </p>
                      )}
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-bronze">
                        <span className="sr-only">View {cat.title} </span>Prices
                        <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-12 text-center">
            <Link
              href="/services/"
              className="eyebrow inline-flex items-center gap-2 border-b border-gold pb-1 text-espresso hover:text-bronze"
            >
              See the full menu
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------- The Space ---------- */}
      <section className="bg-sand/60 py-20 sm:py-28" aria-labelledby="space-heading">
        <Container>
          <div data-reveal className="text-center">
            <p className="eyebrow text-bronze">The Space</p>
            <h2 id="space-heading" className="mt-3 font-display text-4xl sm:text-5xl">
              Soft light, warm leather
            </h2>
            <div className="gold-rule mx-auto mt-6 w-24" aria-hidden="true" />
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-12 md:items-end">
            <figure data-reveal className="col-span-2 md:order-2 md:col-span-5">
              <SalonPhoto
                photo={photos.stylingStations}
                shape="arch"
                aspect="3 / 4"
                sizes="(min-width: 1152px) 440px, (min-width: 768px) 40vw, 90vw"
              />
              <figcaption className="eyebrow mt-4 text-center text-espresso-soft">Styling stations</figcaption>
            </figure>
            <figure data-reveal className="md:order-1 md:col-span-4 md:mb-16">
              <SalonPhoto
                photo={photos.shampooStations}
                aspect="3 / 4"
                sizes="(min-width: 1152px) 350px, (min-width: 768px) 32vw, 45vw"
              />
              <figcaption className="eyebrow mt-4 text-center text-espresso-soft">Shampoo stations</figcaption>
            </figure>
            <figure data-reveal className="md:order-3 md:col-span-3 md:mb-28">
              <SalonPhoto
                photo={photos.reception}
                aspect="3 / 4"
                sizes="(min-width: 1152px) 260px, (min-width: 768px) 24vw, 45vw"
              />
              <figcaption className="eyebrow mt-4 text-center text-espresso-soft">Reception</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* ---------- Free consultation ---------- */}
      <section className="py-20 sm:py-28" aria-labelledby="consult-heading">
        <Container narrow>
          <div
            data-reveal
            className="relative rounded-sm border border-gold/50 bg-cream px-6 py-14 text-center sm:px-14"
          >
            <div className="absolute inset-2 rounded-sm border border-gold/25" aria-hidden="true" />
            <div className="relative">
              <p className="eyebrow text-bronze">Complimentary</p>
              <h2 id="consult-heading" className="mt-3 font-display text-4xl sm:text-5xl">
                Free Hair Consultation
              </h2>
              <div className="gold-rule mx-auto mt-6 w-24" aria-hidden="true" />
              {/* DRAFT COPY: for the owner to review. */}
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-espresso-soft">
                Not sure where to start? Sit down with us to talk through your hair, your goals and the
                services that suit you. No cost and no pressure.
              </p>
              <BookingButtons className="mt-9" align="center" />
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Visit ---------- */}
      <section className="border-t border-taupe/40 bg-sand/60 py-20 sm:py-28" aria-labelledby="visit-heading">
        <Container>
          <div data-reveal className="text-center">
            <p className="eyebrow text-bronze">Visit</p>
            <h2 id="visit-heading" className="mt-3 font-display text-4xl sm:text-5xl">
              Come see us
            </h2>
            <div className="gold-rule mx-auto mt-6 w-24" aria-hidden="true" />
          </div>

          <div className={`mt-14 grid gap-10 ${hasMap() ? "lg:grid-cols-2" : ""}`}>
            <div data-reveal className={`grid gap-10 sm:grid-cols-2 ${hasMap() ? "" : "lg:grid-cols-3"}`}>
              <div>
                <h3 className="eyebrow flex items-center gap-2 text-bronze">
                  <PinIcon className="h-4 w-4" /> Address
                </h3>
                <div className="mt-4 text-lg">
                  <AddressBlock />
                </div>
              </div>
              <div>
                <h3 className="eyebrow flex items-center gap-2 text-bronze">
                  <PhoneIcon className="h-4 w-4" /> Call or Text
                </h3>
                <div className="mt-4 text-lg">
                  <PhoneLine />
                </div>
              </div>
              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="eyebrow flex items-center gap-2 text-bronze">
                  <ClockIcon className="h-4 w-4" /> Hours
                </h3>
                <div className="mt-4 max-w-xs">
                  <HoursList />
                </div>
              </div>
              <div className={`sm:col-span-2 ${hasMap() ? "" : "lg:col-span-3 lg:text-center"}`}>
                <BookingButtons align={hasMap() ? "start" : "center"} />
              </div>
            </div>
            <MapEmbed className="aspect-[4/3] w-full lg:aspect-auto lg:min-h-[420px]" />
          </div>
        </Container>
      </section>
    </>
  );
}
