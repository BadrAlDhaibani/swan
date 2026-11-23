import { useId } from "react";
import { MARK_VIEWBOX, allMarkPaths } from "./logo-paths";

type Tone = "gradient" | "mono";

type MarkProps = {
  tone?: Tone;
  className?: string;
  /** Accessible name. Omit when the mark is decorative or labelled elsewhere. */
  title?: string;
};

/**
 * The swan "S" mark. `gradient` uses champagne gold (gold-light to gold);
 * `mono` uses currentColor so it can sit on any background (e.g. the footer).
 */
export function LogoMark({ tone = "gradient", className, title }: MarkProps) {
  const id = useId().replace(/:/g, "");
  const gradientId = `swan-gold-${id}`;
  const fill = tone === "gradient" ? `url(#${gradientId})` : "currentColor";

  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {tone === "gradient" && (
        <defs>
          <linearGradient id={gradientId} x1="10" y1="0" x2="96" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#D4BC8E" />
            <stop offset="0.55" stopColor="#C4A673" />
            <stop offset="1" stopColor="#B08D57" />
          </linearGradient>
        </defs>
      )}
      {allMarkPaths.map((d, i) => (
        <path key={i} d={d} fill={fill} fillRule="evenodd" />
      ))}
    </svg>
  );
}

type LogoProps = {
  /** `full` = swan S + "WAN" + "SALON & SKIN"; `mark` = swan S only. */
  variant?: "full" | "mark";
  /**
   * `stacked`: "SALON & SKIN" under "WAN" (compact; header, footer, phones).
   * `inline`: "SALON & SKIN" to the right, as on the logo mockup (wide spaces).
   */
  layout?: "stacked" | "inline";
  tone?: Tone;
  /** Font size of "WAN" in rem; everything else scales from it. Omit to size via className. */
  size?: number;
  className?: string;
};

/**
 * Full logo lockup. The swan mark stands in for the S so it reads "SWAN". As on
 * the mockup, the mark is roughly twice the height of the capitals, rising above
 * them and dipping below the baseline. Text is real text (Cormorant Garamond +
 * Jost) so it stays crisp at any size.
 */
export function Logo({ variant = "full", layout = "stacked", tone = "gradient", size, className = "" }: LogoProps) {
  if (variant === "mark") {
    return <LogoMark tone={tone} className={className} title="Swan Salon & Skin" />;
  }

  const wanColor = tone === "gradient" ? "text-espresso" : "";
  const subColor = tone === "gradient" ? "text-espresso-soft" : "";
  const style = size ? { fontSize: `${size}rem` } : undefined;
  const wan = (
    <span className={`font-display font-normal leading-[0.7] tracking-[0.05em] ${wanColor}`}>WAN</span>
  );

  if (layout === "inline") {
    return (
      <span className={`inline-flex items-end leading-none ${className}`} style={style}>
        <span className="sr-only">Swan Salon &amp; Skin</span>
        <LogoMark tone={tone} className="-mb-[0.26em] -mr-[0.02em] h-[1.42em] w-auto shrink-0" />
        <span aria-hidden="true">{wan}</span>
        <span
          aria-hidden="true"
          className={`mb-[0.14em] ml-[0.55em] font-sans font-normal whitespace-nowrap uppercase ${subColor}`}
          style={{ fontSize: "0.16em", letterSpacing: "0.32em" }}
        >
          Salon &amp; Skin
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-end leading-none ${className}`} style={style}>
      <span className="sr-only">Swan Salon &amp; Skin</span>
      <LogoMark tone={tone} className="mr-[0.04em] h-[1.36em] w-auto shrink-0" />
      <span aria-hidden="true" className="flex flex-col items-start">
        {wan}
        <span
          className={`mt-[0.3em] font-sans font-normal whitespace-nowrap uppercase ${subColor}`}
          style={{ fontSize: "0.2em", letterSpacing: "0.38em" }}
        >
          Salon &amp; Skin
        </span>
      </span>
    </span>
  );
}
