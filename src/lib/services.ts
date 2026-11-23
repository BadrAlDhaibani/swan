import type { ServiceCategory } from "@/data/services";

/** Lowest numeric price in a category, or undefined if none is priced. */
export function startingPrice(category: ServiceCategory): number | undefined {
  const prices = category.items
    .map((item) => item.from)
    .filter((n): n is number => typeof n === "number" && n > 0);
  return prices.length ? Math.min(...prices) : undefined;
}
