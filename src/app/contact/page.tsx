import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { bookingHref, howToBook } from "@/lib/booking";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingButtons } from "@/components/BookingButtons";
import { AddressBlock } from "@/components/AddressBlock";
import { HoursList } from "@/components/HoursList";
import { EmailLine, PhoneLine } from "@/components/PhoneLine";
import { SocialLinks, activeSocials } from "@/components/SocialLinks";
import { MapEmbed } from "@/components/MapEmbed";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata = pageMetadata({
  title: "Contact",
  description: `${howToBook} Find the address, opening hours and directions for ${site.name}.`,
  path: "/contact/",
});

const card = "rounded-sm border border-taupe/50 bg-cream p-7 sm:p-8";

export default function ContactPage() {
  return (
    <>
      <section className="pt-14 pb-14 sm:pt-20">
        <Container narrow className="text-center">
          <SectionHeading
            as="h1"
            eyebrow="Get in Touch"
            title={
              <>
                Contact &amp; <em>Visit</em>
              </>
            }
          />
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-espresso-soft">
            {bookingHref
              ? "Book online any time, or call or text us and we'll find a time that works for you."
              : "The easiest way to book is to call or text us. We'll find a time that works for you."}
          </p>
          <BookingButtons className="mt-9" align="center" showText />
        </Container>
        <div data-booking-sentinel aria-hidden="true" />
      </section>

      <section className="bg-sand/60 py-16 sm:py-24" aria-label="Contact details">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className={card} data-reveal>
              <h2 className="eyebrow flex items-center gap-2 text-bronze">
                <PhoneIcon className="h-4 w-4" /> Call or Text
              </h2>
              <p className="mt-4 font-display text-3xl">
                <PhoneLine />
              </p>
              {site.email.trim() !== "" && (
                <>
                  <h2 className="eyebrow mt-8 flex items-center gap-2 text-bronze">
                    <MailIcon className="h-4 w-4" /> Email
                  </h2>
                  <p className="mt-4 text-lg">
                    <EmailLine />
                  </p>
                </>
              )}
              {activeSocials().length > 0 && (
                <>
                  <h2 className="eyebrow mt-8 text-bronze">Follow Along</h2>
                  <SocialLinks className="mt-4" />
                </>
              )}
            </div>

            <div className={card} data-reveal>
              <h2 className="eyebrow flex items-center gap-2 text-bronze">
                <PinIcon className="h-4 w-4" /> Address
              </h2>
              <div className="mt-4 text-lg">
                <AddressBlock />
              </div>
              <h2 className="eyebrow mt-8 flex items-center gap-2 text-bronze">
                <ClockIcon className="h-4 w-4" /> Hours
              </h2>
              <div className="mt-4 max-w-sm">
                <HoursList />
              </div>
            </div>
          </div>

          <MapEmbed className="mt-6 aspect-[4/3] w-full sm:aspect-[16/7]" />
        </Container>
      </section>
    </>
  );
}
