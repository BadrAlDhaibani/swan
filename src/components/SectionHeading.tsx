import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  /** Heading text. Wrap one word in <em> for the italic accent. */
  title: ReactNode;
  /** Heading level, so pages keep a correct outline. */
  as?: "h1" | "h2" | "h3";
  /** `responsive` centres on phones and left-aligns from md up. */
  align?: "left" | "center" | "responsive";
  /** `light` for cream/sand backgrounds, `dark` for espresso. */
  tone?: "light" | "dark";
  id?: string;
  className?: string;
};

const alignText = { left: "", center: "text-center", responsive: "text-center md:text-left" };
const alignRule = { left: "", center: "mx-auto", responsive: "mx-auto md:mx-0" };

export function SectionHeading({
  eyebrow,
  title,
  as: Tag = "h2",
  align = "center",
  tone = "light",
  id,
  className = "",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={`${alignText[align]} ${className}`}>
      {eyebrow && <p className={`eyebrow ${dark ? "text-gold-light" : "text-bronze"}`}>{eyebrow}</p>}
      <Tag
        id={id}
        className={`mt-3 font-display ${
          Tag === "h1" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-[3.5rem]"
        } font-normal ${dark ? "text-cream [&_em]:text-gold-light" : ""}`}
      >
        {title}
      </Tag>
      <div className={`gold-rule mt-6 w-24 ${alignRule[align]}`} aria-hidden="true" />
    </div>
  );
}
