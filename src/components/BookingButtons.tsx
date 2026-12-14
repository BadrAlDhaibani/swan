import { telHref, smsHref } from "@/lib/contact";
import { bookingHref } from "@/lib/booking";
import { BookingLink } from "./BookingLink";
import { CalendarIcon, PhoneIcon, MessageIcon } from "./Icons";

type Props = {
  /** `light` for cream/sand backgrounds, `dark` for espresso. */
  tone?: "light" | "dark";
  align?: "start" | "center";
  /** Also show "Text Us" next to "Call" when online booking is set up. */
  showText?: boolean;
  className?: string;
};

// Tighter below 360px so "Book an Appointment" fits the narrowest phones on one line.
const btn =
  "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3 max-[359px]:px-4 md:px-5 lg:px-7 text-sm font-medium uppercase tracking-[0.18em] max-[359px]:tracking-[0.12em] transition-colors duration-300";

/**
 * Primary "Book an Appointment" (Square) + secondary "Call". Until online
 * booking is set up in content/site.json, shows "Call to Book" + "Text Us".
 */
export function BookingButtons({
  tone = "light",
  align = "start",
  showText = false,
  className = "",
}: Props) {
  const primary =
    tone === "light"
      ? "bg-espresso text-cream hover:bg-cognac-deep"
      : "bg-gold-light text-espresso hover:bg-cream";
  const secondary =
    tone === "light"
      ? "border border-gold text-espresso hover:bg-gold-light/40"
      : "border border-gold-light/70 text-cream hover:bg-cream/10";
  const primaryIcon = tone === "light" ? "text-gold-light" : "";
  const secondaryIcon = tone === "light" ? "text-gold" : "text-gold-light";

  const textUs = (
    <a href={smsHref} className={`${btn} ${secondary}`}>
      <MessageIcon className={secondaryIcon} />
      Text Us
    </a>
  );

  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        align === "center" ? "sm:justify-center" : ""
      } ${className}`}
    >
      {bookingHref ? (
        <>
          <BookingLink href={bookingHref} className={`${btn} ${primary}`}>
            <CalendarIcon className={primaryIcon} />
            Book an Appointment
          </BookingLink>
          <a href={telHref} className={`${btn} ${secondary}`}>
            <PhoneIcon className={secondaryIcon} />
            Call Us
          </a>
          {showText && textUs}
        </>
      ) : (
        <>
          <a href={telHref} className={`${btn} ${primary}`}>
            <PhoneIcon className={primaryIcon} />
            Call to Book
          </a>
          {textUs}
        </>
      )}
    </div>
  );
}
