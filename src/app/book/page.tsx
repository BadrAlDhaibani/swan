import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { squareBookingUrl, widgetSrc } from "@/lib/booking";
import { telHref, smsHref } from "@/lib/contact";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingButtons } from "@/components/BookingButtons";
import { PhoneLine } from "@/components/PhoneLine";
import { SquareBookingWidget } from "@/components/SquareBookingWidget";
import { Todo } from "@/components/Todo";
import { ArrowIcon } from "@/components/Icons";

export const metadata = pageMetadata({
  title: "Book an Appointment",
  description: `Book your next cut, colour or treatment at ${site.name} online. Choose your service, stylist and time.`,
  path: "/book/",
});

export default function BookPage() {
  return (
    <>
      <section className="pt-14 pb-10 sm:pt-20">
        <Container narrow className="text-center">
          <SectionHeading
            as="h1"
            eyebrow="Online Booking"
            title={
              <>
                Book an <em>appointment</em>
              </>
            }
          />
          {/* DRAFT COPY: for the owner to review. */}
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-espresso-soft">
            Choose your service, stylist and a time that suits you. Not sure what to book? Start with a free hair
            consultation.
          </p>
        </Container>
      </section>

      {widgetSrc ? (
        <section aria-label="Online booking" className="pb-16 sm:pb-24">
          {/* Full-bleed on phones so Square's booking flow gets the whole width. */}
          <div className="mx-auto w-full max-w-4xl sm:px-8">
            <div className="border-y border-taupe/40 bg-white sm:rounded-sm sm:border">
              <SquareBookingWidget src={widgetSrc} title={`Book an appointment at ${site.name}`} />
            </div>
          </div>
          {squareBookingUrl && (
            <p className="mt-6 px-5 text-center text-espresso-soft">
              Trouble seeing the booking form?{" "}
              <a
                href={squareBookingUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 border-b border-gold text-espresso hover:text-bronze"
              >
                Open booking in a new tab
                <ArrowIcon className="h-4 w-4" />
              </a>
            </p>
          )}
        </section>
      ) : (
        <section aria-label="Online booking" className="pb-16 sm:pb-24">
          <Container narrow className="text-center">
            {squareBookingUrl ? (
              <BookingButtons align="center" />
            ) : (
              <>
                <p>
                  <Todo label="Square booking link or embed code" />
                </p>
                <p className="mt-6 text-espresso-soft">Until online booking opens, call or text us to book.</p>
                <BookingButtons className="mt-8" align="center" />
              </>
            )}
          </Container>
        </section>
      )}

      {widgetSrc && (
        <section className="bg-sand/60 py-16 sm:py-20" aria-labelledby="book-help-heading">
          <Container narrow className="text-center">
            <h2 id="book-help-heading" className="font-display text-3xl sm:text-4xl">
              Prefer to talk it through?
            </h2>
            <p className="mt-4 text-lg text-espresso-soft">
              Call or text <PhoneLine className="text-espresso" /> and we&apos;ll find a time together.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={telHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold px-7 text-sm font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:bg-gold-light/40"
              >
                Call Us
              </a>
              <a
                href={smsHref}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold px-7 text-sm font-medium tracking-[0.18em] text-espresso uppercase transition-colors hover:bg-gold-light/40"
              >
                Text Us
              </a>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
