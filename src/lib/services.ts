import type { ServiceCategory } from "@/data/services";

/** First number in a price string: "From $85" -> 85, "$150–$210+" -> 150, "Free" -> undefined. */
export function priceFrom(price: string): number | undefined {
  const match = price.match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : undefined;
}

/** Lowest numeric price in a category, or undefined if none is priced. */
export function startingPrice(category: ServiceCategory): number | undefined {
  const prices = category.items
    .map((item) => priceFrom(item.price))
    .filter((n): n is number => typeof n === "number" && n > 0);
  return prices.length ? Math.min(...prices) : undefined;
}
