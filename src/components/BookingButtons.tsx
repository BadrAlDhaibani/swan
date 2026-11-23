import { telHref, smsHref } from "@/lib/contact";
import { PhoneIcon, MessageIcon } from "./Icons";

type Props = {
  /** `light` for cream/sand backgrounds, `dark` for charcoal. */
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
};

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3 md:px-5 lg:px-7 text-sm font-medium uppercase tracking-[0.18em] transition-colors duration-300";

/** Primary "Call to Book" + secondary "Text Us". Numbers come from site config. */
export function BookingButtons({ tone = "light", align = "start", className = "" }: Props) {
  const primary =
    tone === "light"
      ? "bg-espresso text-cream hover:bg-cognac-deep"
      : "bg-gold-light text-espresso hover:bg-cream";
  const secondary =
    tone === "light"
      ? "border border-gold text-espresso hover:bg-gold-light/40"
      : "border border-gold-light/70 text-cream hover:bg-cream/10";

  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        align === "center" ? "sm:justify-center" : ""
      } ${className}`}
    >
      <a href={telHref} className={`${btn} ${primary}`}>
        <PhoneIcon className={tone === "light" ? "text-gold-light" : ""} />
        Call to Book
      </a>
      <a href={smsHref} className={`${btn} ${secondary}`}>
        <MessageIcon className={tone === "light" ? "text-gold" : "text-gold-light"} />
        Text Us
      </a>
    </div>
  );
}
