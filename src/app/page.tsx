import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { photos } from "@/data/photos";
import { startingPrice } from "@/lib/services";
import { howToBook } from "@/lib/booking";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/Container";
import { LogoMark } from "@/components/Logo";
import { BookingButtons } from "@/components/BookingButtons";
import { SalonPhoto } from "@/components/SalonPhoto";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamSection } from "@/components/TeamSection";
import { AddressBlock } from "@/components/AddressBlock";
import { HoursList } from "@/components/HoursList";
import { PhoneLine } from "@/components/PhoneLine";
import { MapEmbed, hasMap } from "@/components/MapEmbed";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata = pageMetadata({
  title: `${site.name} | Hair Salon, Colour & Styling`,
  description:
    `A calm, welcoming hair salon for haircuts, styling, Redken colour, highlights, balayage and treatments. Free hair consultations. ${howToBook}`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero-light relative isolate overflow-hidden">
        <Container className="grid items-center gap-12 pt-10 pb-16 md:min-h-[calc(100svh-5rem)] md:grid-cols-2 md:gap-10 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="text-center md:text-left">
            <h1>
              <span className="eyebrow block text-bronze">{site.name}</span>
              <span className="sr-only">: </span>
              <span className="mt-6 block text-5xl leading-[1.02] sm:text-6xl md:text-[3.5rem] lg:text-7xl">
                <span className="block">Look good,</span> <span className="block">feel <em>beautiful</em>,</span>{" "}
                <span className="block">be you.</span>
              </span>
            </h1>

            <div className="gold-rule mx-auto mt-8 w-28 md:mx-0" aria-hidden="true" />

            {/* DRAFT COPY: for the owner to review. */}
            <p className="mx-auto mt-8 max-w-md font-display text-2xl leading-snug text-espresso-soft italic sm:text-[1.75rem] md:mx-0">
              A calm, welcoming salon for cuts, colour and care, made around you.
            </p>

            {/* On tablets the column is narrow, so the buttons fill it rather than wrapping unevenly. */}
            <BookingButtons className="mt-10 justify-center md:justify-start md:max-lg:[&>*]:grow" align="center" />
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
              className="arch-reveal"
              sizes="(min-width: 1152px) 560px, (min-width: 768px) 46vw, 90vw"
            />
          </div>
        </Container>
        <div data-booking-sentinel aria-hidden="true" />
      </section>

      {/* ---------- Intro ---------- */}
      <section className="bg-sand/60 py-20 sm:py-28">
        <Container narrow className="text-center">
          <div data-reveal>
            <SectionHeading
              eyebrow="Welcome"
              title={
                <>
                  A quiet moment, made for <em>you</em>
                </>
              }
            />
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
            <SectionHeading
              id="services-heading"
              eyebrow="Services"
              title={
                <>
                  Cuts, colour <em>&amp;</em> care
                </>
              }
            />
          </div>

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((cat, i) => {
              const from = startingPrice(cat);
              return (
                <li key={cat.id} data-reveal style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as CSSProperties}>
                  <Link
                    href={`/services/#${cat.id}`}
                    className="group flex h-full flex-col rounded-sm border border-transparent border-t-taupe/60 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-cream hover:shadow-[0_12px_30px_-12px_rgba(58,45,36,0.18)]"
                  >
                    <span className="font-display text-xl text-gold italic" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-[1.7rem] leading-tight">{cat.title}</h3>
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
        <Container className="grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div data-reveal className="md:col-span-5">
            <SectionHeading
              id="space-heading"
              align="responsive"
              eyebrow="The Space"
              title={
                <>
                  Soft light, <em>warm</em> leather
                </>
              }
            />
            {/* DRAFT COPY: for the owner to review. */}
            <p className="mx-auto mt-8 max-w-md text-center text-lg leading-relaxed text-espresso-soft md:mx-0 md:text-left">
              Arched mirrors, cognac leather chairs and plenty of natural light. A bright, unhurried space to
              sit back and enjoy your time with us.
            </p>
          </div>

          <div className="grid grid-cols-12 items-end gap-4 sm:gap-6 md:col-span-7">
            <figure data-reveal className="group col-span-7">
              <SalonPhoto
                photo={photos.shampooStations}
                shape="arch"
                aspect="3 / 4"
                className="photo-zoom"
                sizes="(min-width: 1152px) 380px, (min-width: 768px) 33vw, 55vw"
              />
              <figcaption className="eyebrow mt-4 text-center text-espresso-soft">Shampoo stations</figcaption>
            </figure>
            <figure
              data-reveal
              className="group col-span-5 mb-10 sm:mb-16"
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              <SalonPhoto
                photo={photos.reception}
                aspect="3 / 4"
                className="photo-zoom"
                sizes="(min-width: 1152px) 270px, (min-width: 768px) 24vw, 40vw"
              />
              <figcaption className="eyebrow mt-4 text-center text-espresso-soft">Reception</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* ---------- Team (hidden until stylists are added) ---------- */}
      <TeamSection />

      {/* ---------- Free consultation ---------- */}
      <section className="relative isolate overflow-hidden bg-espresso py-20 sm:py-28" aria-labelledby="consult-heading">
        <LogoMark
          tone="mono"
          className="pointer-events-none absolute -right-20 -bottom-28 -z-10 h-[26rem] w-auto text-gold-light opacity-[0.07] sm:h-[34rem]"
        />
        <Container narrow className="text-center">
          <div data-reveal>
            <SectionHeading
              id="consult-heading"
              tone="dark"
              eyebrow="Complimentary"
              title={
                <>
                  Free hair <em>consultation</em>
                </>
              }
            />
            {/* DRAFT COPY: for the owner to review. */}
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
              Not sure where to start? Sit down with us to talk through your hair, your goals and the services
              that suit you. No cost and no pressure.
            </p>
            <BookingButtons tone="dark" className="mt-9" align="center" />
          </div>
        </Container>
      </section>

      {/* ---------- Visit ---------- */}
      <section className="bg-sand/60 py-20 sm:py-28" aria-labelledby="visit-heading">
        <Container>
          <div data-reveal>
            <SectionHeading
              id="visit-heading"
              eyebrow="Visit"
              title={
                <>
                  Come <em>see</em> us
                </>
              }
            />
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
