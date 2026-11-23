/**
 * Salon photos. While `src` is null, a neutral placeholder block with the same
 * proportions is shown instead, so the layout does not shift once photos land.
 *
 * To add or swap a photo: put the file in `public/assets/photos/`, set `src` to
 * "/assets/photos/<file-name>", and set `width` / `height` to the image's
 * real pixel size.
 */

export type Photo = {
  id: string;
  /** Placeholder label, e.g. "Photo: styling stations". */
  label: string;
  alt: string;
  src: string | null;
  width: number;
  height: number;
  /** CSS object-position: which part stays in view when the frame crops the photo. */
  position?: string;
};

export const photos = {
  stylingStations: {
    id: "styling-stations",
    label: "Photo: styling stations",
    alt: "A row of cognac leather styling chairs on round black mats, facing tall arched mirrors with warm backlighting and vases of white hydrangeas",
    src: "/assets/photos/styling-stations.jpg",
    width: 765,
    height: 1024,
    position: "60% 50%",
  },
  shampooStations: {
    id: "shampoo-stations",
    label: "Photo: shampoo stations",
    alt: "Two cognac leather shampoo chairs with white basins beneath bright windows, beside a softly lit shelf of hair products",
    src: "/assets/photos/shampoo-stations.jpg",
    width: 697,
    height: 1024,
    position: "35% 50%",
  },
  reception: {
    id: "reception",
    label: "Photo: reception",
    alt: "A fluted walnut reception desk beside a white French door, with a potted tree on a dark tile floor",
    src: "/assets/photos/reception.jpg",
    width: 384,
    height: 512,
    position: "60% 50%",
  },
} satisfies Record<string, Photo>;
