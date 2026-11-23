import Image from "next/image";
import type { Photo } from "@/data/photos";
import { LogoMark } from "./Logo";

type Props = {
  photo: Photo;
  /** Responsive `sizes` hint for the browser. */
  sizes: string;
  /** Load eagerly with high priority (above-the-fold hero only). */
  priority?: boolean;
  /** Override the box ratio, e.g. "3 / 4". Defaults to the photo's own ratio. */
  aspect?: string;
  /** "arch" echoes the salon's arched mirrors; "rect" is a plain frame. */
  shape?: "arch" | "rect";
  className?: string;
};

/**
 * A salon photo in a fixed-ratio frame. Until a real photo is wired in
 * (`src` is null), shows a calm cream/taupe placeholder with a label.
 * The frame keeps its size either way, so there is no layout shift.
 */
export function SalonPhoto({
  photo,
  sizes,
  priority = false,
  aspect,
  shape = "rect",
  className = "",
}: Props) {
  const ratio = aspect ?? `${photo.width} / ${photo.height}`;
  const radius = shape === "arch" ? "rounded-t-[999px] rounded-b-sm" : "rounded-sm";

  return (
    <div
      className={`relative overflow-hidden ${radius} bg-sand ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={photo.position ? { objectPosition: photo.position } : undefined}
          {...(priority ? { preload: true, fetchPriority: "high" as const } : { loading: "lazy" as const })}
        />
      ) : (
        <div
          role="img"
          aria-label={photo.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-sand via-[#ece2d5] to-[#d9cab7]"
        >
          <div
            className={`absolute inset-3 ${radius} border border-gold/40`}
            aria-hidden="true"
          />
          <LogoMark className="h-14 w-auto opacity-50" />
          <span className="eyebrow px-6 text-center text-espresso-soft">{photo.label}</span>
        </div>
      )}
    </div>
  );
}
