/**
 * Every business detail lives here so it can be filled in from one place.
 *
 * Values starting with "TODO" are placeholders: they show up on the site as an
 * obvious "to be added" marker and are left out of search-engine data.
 * Empty strings ("") hide the related feature entirely (map, social icons).
 *
 * See TODO.md for the list of details still waiting on real info.
 */
export const site = {
  name: "Swan Salon & Skin",
  tagline: "Look Good • Feel Beautiful • Be You",
  domain: "https://swansalon.ca",
  phone: "TODO_PHONE", // display format, e.g. "(902) 555-0123"
  phoneHref: "TODO_PHONE_E164", // e.g. "+19025550123", used for tel: and sms:
  email: "TODO_EMAIL",
  address: {
    street: "TODO_STREET",
    city: "TODO_CITY",
    province: "TODO_PROVINCE",
    postalCode: "TODO_POSTAL",
  },
  mapEmbedUrl: "", // Google Maps embed URL, section hides if empty
  hours: [
    { days: "Monday", time: "TODO" },
    { days: "Tuesday", time: "TODO" },
    { days: "Wednesday", time: "TODO" },
    { days: "Thursday", time: "TODO" },
    { days: "Friday", time: "TODO" },
    { days: "Saturday", time: "TODO" },
    { days: "Sunday", time: "TODO" },
  ],
  socials: {
    instagram: "", // hide icon if empty
    facebook: "",
    tiktok: "",
  },
};

export type Site = typeof site;
