/**
 * The salon's service menu, transcribed from the printed price list.
 *
 * - `price` is the display string exactly as printed ("+" means "starting at").
 * - `from` is the lowest numeric price, used to compute "from $X" on the home
 *   page. Leave it out for items with no number ("Free", "Consultation").
 */

export type ServiceItem = {
  name: string;
  price: string;
  from?: number;
};

export type ServiceCategory = {
  /** Used for the /services/#id anchor. */
  id: string;
  title: string;
  /** Short line shown under the title. */
  note?: string;
  /** One-line summary for the home page card. Draft copy for the owner to review. */
  summary: string;
  items: ServiceItem[];
};

export const services: ServiceCategory[] = [
  {
    id: "haircuts-styling",
    title: "Haircuts & Styling",
    summary: "Cuts, blow-dries and styling for every day and every occasion.",
    items: [
      { name: "Women's Haircut & Style", price: "$50", from: 50 },
      { name: "Men's Haircut", price: "$35", from: 35 },
      { name: "Children's Haircut (under 12)", price: "$25", from: 25 },
      { name: "Teen Haircut (12–17)", price: "$35", from: 35 },
      { name: "Bang Trim", price: "$12", from: 12 },
      { name: "Shampoo & Blow-Dry, Short", price: "$30", from: 30 },
      { name: "Shampoo & Blow-Dry, Medium", price: "$35", from: 35 },
      { name: "Shampoo & Blow-Dry, Long", price: "$45", from: 45 },
      { name: "Shampoo & Blow-Dry, Extra Long/Thick", price: "$55", from: 55 },
      { name: "Curls or Flat Iron Add-On", price: "$15", from: 15 },
      { name: "Special Occasion Styling", price: "$75+", from: 75 },
      { name: "Bridal Styling", price: "Consultation" },
    ],
  },
  {
    id: "permanent-colour",
    title: "Permanent Colour",
    note: "With Redken",
    summary: "Root touch-ups, full colour and grey coverage with Redken.",
    items: [
      { name: 'Root Touch-Up (up to 1")', price: "$85", from: 85 },
      { name: "Root Touch-Up + Haircut", price: "$125", from: 125 },
      { name: "Root Touch-Up + Blow-Dry", price: "$115", from: 115 },
      { name: "Full Colour, Short", price: "$100", from: 100 },
      { name: "Full Colour, Medium", price: "$120", from: 120 },
      { name: "Full Colour, Long", price: "$140", from: 140 },
      { name: "Full Colour, Extra Long/Thick", price: "$160+", from: 160 },
      { name: "Full Colour + Haircut", price: "$150–$210+", from: 150 },
      { name: "All-Over Colour + Blow-Dry", price: "$130–$180+", from: 130 },
      { name: "Grey Coverage", price: "From $85", from: 85 },
      { name: "Colour Refresh / Root Smudge", price: "$65+", from: 65 },
    ],
  },
  {
    id: "highlights-blonding",
    title: "Highlights & Blonding",
    summary: "Face-framing pieces, partial and full highlights, babylights and toners.",
    items: [
      { name: "Face-Framing Highlights", price: "$85", from: 85 },
      { name: "Partial Highlights", price: "$135", from: 135 },
      { name: "Full Highlights", price: "$195", from: 195 },
      { name: "Partial Highlights + Haircut", price: "$175", from: 175 },
      { name: "Full Highlights + Haircut", price: "$235", from: 235 },
      { name: "Partial Highlights + Blow-Dry", price: "$165", from: 165 },
      { name: "Full Highlights + Blow-Dry", price: "$225", from: 225 },
      { name: "Babylights", price: "$220+", from: 220 },
      { name: "Root Shadow", price: "$45+", from: 45 },
      { name: "Toner / Gloss", price: "$55", from: 55 },
      { name: "Toner with Highlights", price: "$40", from: 40 },
      { name: "Bleach Root Retouch", price: "$110+", from: 110 },
      { name: "Bleach and Tone", price: "$160+", from: 160 },
    ],
  },
  {
    id: "balayage-specialty-colour",
    title: "Balayage & Specialty Colour",
    summary: "Hand-painted balayage, lived-in blondes, vivids and colour correction.",
    items: [
      { name: "Partial Balayage", price: "$175", from: 175 },
      { name: "Full Balayage", price: "$245", from: 245 },
      { name: "Balayage + Haircut", price: "$285", from: 285 },
      { name: "Balayage + Blow-Dry", price: "$275", from: 275 },
      { name: "Full Balayage + Toner + Haircut + Style", price: "$315+", from: 315 },
      { name: "Colour Melting", price: "$75+", from: 75 },
      { name: "Lived-In Blonde", price: "$250+", from: 250 },
      { name: "Colour Transformation", price: "Consultation" },
      { name: "Colour Correction", price: "$100/hour", from: 100 },
      { name: "Fashion Colours / Vivid Colours", price: "$180+", from: 180 },
      { name: "Copper / Red Transformation", price: "$150+", from: 150 },
    ],
  },
  {
    id: "treatments",
    title: "Treatments",
    summary: "Redken conditioning, bonding and scalp treatments for healthy hair.",
    items: [
      { name: "Redken Conditioning Treatment", price: "$25", from: 25 },
      { name: "Redken Acidic Bonding Treatment", price: "$35", from: 35 },
      { name: "Deep Conditioning Treatment", price: "$30", from: 30 },
      { name: "Bond-Building Treatment Add-On", price: "$25", from: 25 },
      { name: "Scalp Treatment", price: "$35", from: 35 },
      { name: "Treatment with Colour", price: "$20", from: 20 },
    ],
  },
  {
    id: "additional-services",
    title: "Additional Services",
    summary: "Consultations, braiding, updos and the extras that finish a look.",
    items: [
      { name: "Hair Consultation", price: "Free" },
      { name: "Extra Colour Mixture", price: "$15–$25", from: 15 },
      { name: "Extra Product (Very Thick/Long Hair)", price: "$20–$40+", from: 20 },
      { name: "Hair Ironing", price: "$25", from: 25 },
      { name: "Simple Braiding", price: "$25+", from: 25 },
      { name: "Updo / Formal Hairstyle", price: "$75+", from: 75 },
    ],
  },
];
