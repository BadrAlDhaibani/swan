import type { ServiceItem } from "@/data/services";

/**
 * Service rows: name (and optional description) and price with a dotted
 * leader on wider screens, stacked name-over-price on small screens.
 */
export function PriceList({ items }: { items: ServiceItem[] }) {
  return (
    <ul className="divide-y divide-taupe/35">
      {items.map((item) => (
        <li key={item.name} className="py-3.5 sm:flex sm:items-baseline">
          <span className="block sm:max-w-[75%]">
            <span className="block text-lg leading-snug text-espresso">{item.name}</span>
            {item.description && (
              <span className="mt-1 block text-sm leading-relaxed text-espresso-soft">{item.description}</span>
            )}
          </span>
          <span className="price-leader hidden sm:block" aria-hidden="true" />
          <span className="mt-1 block font-display text-xl font-medium whitespace-nowrap text-bronze sm:mt-0 sm:text-2xl">
            {item.price}
          </span>
        </li>
      ))}
    </ul>
  );
}
