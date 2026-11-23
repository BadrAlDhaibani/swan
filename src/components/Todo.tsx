/**
 * Obvious placeholder for business info that has not been provided yet.
 * Fill in the value in src/config/site.ts and this disappears.
 */
export function Todo({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`inline-block rounded-sm border border-dashed px-2 py-0.5 text-sm font-normal ${
        dark ? "border-gold-light/70 text-cream" : "border-cognac/70 text-espresso-soft"
      }`}
    >
      To be added: {label}
    </span>
  );
}
