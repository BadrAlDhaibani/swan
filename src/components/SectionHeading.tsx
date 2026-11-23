type Props = {
  eyebrow?: string;
  title: string;
  /** Heading level, so pages keep a correct outline. */
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, as: Tag = "h2", align = "center", className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {eyebrow && <p className="eyebrow text-bronze">{eyebrow}</p>}
      <Tag
        className={`mt-3 font-display ${
          Tag === "h1" ? "text-5xl sm:text-6xl" : "text-4xl sm:text-5xl"
        } font-normal`}
      >
        {title}
      </Tag>
      <div className={`gold-rule mt-6 w-24 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
    </div>
  );
}
