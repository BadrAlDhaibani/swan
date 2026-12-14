"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { telHref, smsHref } from "@/lib/contact";
import { bookingHref } from "@/lib/booking";
import { BookingLink } from "./BookingLink";
import { CalendarIcon, MessageIcon, PhoneIcon } from "./Icons";

/**
 * Slim sticky booking bar for phones: Book + Call once online booking is set
 * up, Call / Text until then. Appears once the page's `[data-booking-sentinel]`
 * element (end of the hero or page header) has scrolled out of view. Hidden on
 * md+ screens and on the booking page itself.
 */
export function MobileBookingBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // A scroll check (rather than IntersectionObserver) so fast jumps past the
    // sentinel, e.g. anchor links, still reveal the bar.
    const sentinel = document.querySelector("[data-booking-sentinel]");
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(sentinel ? sentinel.getBoundingClientRect().top < 0 : window.scrollY > 480);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (pathname.startsWith("/book")) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-gold/30 bg-cream/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(58,45,36,0.08)] backdrop-blur transition-transform duration-500 ease-[var(--ease-soft)] md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      {bookingHref ? (
        <div className="flex gap-3">
          <BookingLink
            href={bookingHref}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-medium tracking-[0.18em] whitespace-nowrap text-cream uppercase max-[359px]:text-xs max-[359px]:tracking-[0.14em]"
          >
            <CalendarIcon className="h-4 w-4 text-gold-light" />
            Book an Appointment
          </BookingLink>
          <a
            href={telHref}
            aria-label="Call us"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold text-espresso"
          >
            <PhoneIcon className="h-4 w-4 text-gold" />
          </a>
        </div>
      ) : (
        <div className="flex gap-3">
          <a
            href={telHref}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-espresso text-sm font-medium tracking-[0.18em] text-cream uppercase"
          >
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            Call
          </a>
          <a
            href={smsHref}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-gold text-sm font-medium tracking-[0.18em] text-espresso uppercase"
          >
            <MessageIcon className="h-4 w-4 text-gold" />
            Text
          </a>
        </div>
      )}
    </div>
  );
}
