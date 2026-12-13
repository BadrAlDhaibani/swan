import data from "../../content/services.json";

/**
 * The salon's service menu, stored in `content/services.json` (editable in
 * Pages CMS under "Services & prices").
 *
 * `price` is the display string exactly as printed ("+" means "starting at").
 * The first number in it becomes the "From $X" on the home page, so "Free" or
 * "Consultation" simply have no starting price.
 */

export type ServiceItem = {
  name: string;
  price: string;
  /** Optional one or two lines shown under the name on the Services page. */
  description?: string | null;
};

export type ServiceCategory = {
  /** Used for the /services/#id anchor. */
  id: string;
  title: string;
  /** Short line shown under the title. */
  note?: string | null;
  /** One-line summary for the home page card. Draft copy for the owner to review. */
  summary: string;
  /** Optional longer intro shown at the top of the category on the Services page. */
  description?: string | null;
  /** Optional photo path, e.g. "/assets/photos/balayage.jpg". */
  photo?: string | null;
  /** Optional Square link that opens booking with this category's services. */
  bookingUrl?: string | null;
  items: ServiceItem[];
};

// Cast: the CMS may write `null` for empty optional fields, which JSON type inference can't predict.
export const services = data as ServiceCategory[];
