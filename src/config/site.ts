import data from "../../content/site.json";

/**
 * Every business detail lives in `content/site.json` (editable in Pages CMS
 * under "Business details") so it can be filled in from one place.
 *
 * Values starting with "TODO" are placeholders: they show up on the site as an
 * obvious "to be added" marker and are left out of search-engine data.
 * Empty strings ("") hide the related feature entirely (map, social icons).
 *
 * See TODO.md for the list of details still waiting on real info.
 */
export type Site = {
  name: string;
  tagline: string;
  domain: string;
  /** Display format, e.g. "(902) 555-0123". */
  phone: string;
  /** E.164, e.g. "+19025550123", used for tel: and sms:. */
  phoneHref: string;
  email: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
  /** Google Maps embed URL, section hides if empty. */
  mapEmbedUrl: string;
  hours: { days: string; time: string }[];
  /** Each icon hides if its link is empty. */
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  /** Square Appointments. See src/lib/booking.ts for how these are used. */
  booking: {
    /** Square's online booking site link. */
    url: string;
    /** The full embed code from Square (a <script> tag). */
    embedCode: string;
  };
};

export const site: Site = data;
