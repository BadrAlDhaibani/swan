import { useId } from "react";
import {
  GOLD_STOPS,
  LOCKUP_HEIGHT,
  LOCKUP_VIEWBOX,
  LOCKUP_WIDTH,
  MARK_HEIGHT,
  MARK_VIEWBOX,
  MARK_WIDTH,
  SALON_COLOR,
  salonPaths,
  swanPaths,
  wanPaths,
} from "./logo-paths";

type Tone = "gradient" | "mono";

type SvgProps = {
  tone?: Tone;
  className?: string;
  /** Accessible name. Omit when the logo is decorative or labelled elsewhere (e.g. by its link). */
  title?: string;
};

/** Champagne-gold gradient from the top-left to the bottom-right of a width x height box. */
function GoldGradient({ id, width, height }: { id: string; width: number; height: number }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2={Math.round(width * 0.3)} y2={height} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={GOLD_STOPS[0]} />
        <stop offset="0.5" stopColor={GOLD_STOPS[1]} />
        <stop offset="1" stopColor={GOLD_STOPS[2]} />
      </linearGradient>
    </defs>
  );
}

function a11y(title?: string) {
  return title
    ? ({ role: "img", "aria-label": title } as const)
    : ({ "aria-hidden": true } as const);
}

/**
 * The swan "S" mark on its own. `gradient` uses the logo's champagne gold;
 * `mono` uses currentColor so it can sit on any background.
 */
export function LogoMark({ tone = "gradient", className, title }: SvgProps) {
  const gradientId = `swan-gold-${useId().replace(/:/g, "")}`;
  const fill = tone === "gradient" ? `url(#${gradientId})` : "currentColor";

  return (
    <svg viewBox={MARK_VIEWBOX} className={className} focusable="false" {...a11y(title)}>
      {tone === "gradient" && <GoldGradient id={gradientId} width={MARK_WIDTH} height={MARK_HEIGHT} />}
      {swanPaths.map((d, i) => (
        <path key={i} d={d} fill={fill} />
      ))}
    </svg>
  );
}

/**
 * Full logo lockup, traced from the client's logo: the swan stands in for the S
 * of "SWAN", with "SALON" centred underneath. Size it by height (e.g. `h-14 w-auto`).
 * `gradient`: gold swan and WAN with a bronze SALON; `mono`: all currentColor.
 */
export function Logo({ tone = "gradient", className, title }: SvgProps) {
  const gradientId = `swan-gold-${useId().replace(/:/g, "")}`;
  const gold = tone === "gradient" ? `url(#${gradientId})` : "currentColor";
  const salon = tone === "gradient" ? SALON_COLOR : "currentColor";

  return (
    <svg viewBox={LOCKUP_VIEWBOX} className={className} focusable="false" {...a11y(title)}>
      {tone === "gradient" && <GoldGradient id={gradientId} width={LOCKUP_WIDTH} height={LOCKUP_HEIGHT} />}
      {[...swanPaths, ...wanPaths].map((d, i) => (
        <path key={i} d={d} fill={gold} />
      ))}
      {salonPaths.map((d, i) => (
        <path key={`s${i}`} d={d} fill={salon} />
      ))}
    </svg>
  );
}
