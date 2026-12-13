import data from "../../content/photos.json";

/**
 * Salon photos, stored in `content/photos.json` (editable in Pages CMS under
 * "Salon photos"). While `src` is empty, a neutral placeholder block with the
 * same proportions is shown instead, so the layout does not shift.
 */

export type Photo = {
  /** Placeholder label, e.g. "Photo: styling stations". */
  label: string;
  alt: string;
  src: string | null;
  /** CSS object-position: which part stays in view when the frame crops the photo. */
  position?: string;
};

type PhotoData = { src?: string | null; alt?: string | null; position?: string | null };

function photo(entry: PhotoData, label: string): Photo {
  return { label, alt: entry.alt ?? "", src: entry.src?.trim() || null, position: entry.position?.trim() || undefined };
}

const entries = data as Record<"stylingStations" | "shampooStations" | "reception", PhotoData>;

export const photos = {
  stylingStations: photo(entries.stylingStations, "Photo: styling stations"),
  shampooStations: photo(entries.shampooStations, "Photo: shampoo stations"),
  reception: photo(entries.reception, "Photo: reception"),
} satisfies Record<string, Photo>;
