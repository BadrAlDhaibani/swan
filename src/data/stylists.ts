import data from "../../content/stylists.json";

/**
 * The team, stored in `content/stylists.json` (editable in Pages CMS under
 * "Stylists"). The "Meet the Team" section on the home page stays hidden
 * until at least one stylist is added.
 */

export type Stylist = {
  name: string;
  /** e.g. "Owner & Colour Specialist". */
  role?: string | null;
  /** Optional photo path, e.g. "/assets/photos/jane.jpg". */
  photo?: string | null;
  bio?: string | null;
  specialties?: string[] | null;
  /** Optional Square link that opens booking with this stylist preselected. */
  bookingUrl?: string | null;
};

export const stylists = data as Stylist[];
