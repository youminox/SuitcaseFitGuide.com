export const SITE_DOMAIN = "SuitcaseFitGuide.com";
export const SITE_NAME = "SuitcaseFitGuide";
export const SITE_URL = "https://suitcasefitguide.com";
export const SITE_TAGLINE = "US Airline Carry-On & Personal Item Dimension Fit Checker";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAST_DATA_VERIFIED = "2026-12-09";
export const LAST_DATA_VERIFIED_LABEL = "December 9, 2026";

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "us-legacy-airline-carry-on",
    name: "US Legacy Airline Carry-On Bags",
    shortName: "Legacy Airlines",
    description:
      "22 × 14 × 9 inch carry-on suitcases and overhead bags tested against Delta, United, American, Alaska, and Hawaiian Airlines rules.",
    icon: "✈️",
  },
  {
    slug: "us-budget-airline-bags",
    name: "US Budget Airline Bags & Sizer Picks",
    shortName: "Budget Airlines",
    description:
      "Strict sizer-compliant carry-ons and free personal item bags for Spirit, Frontier, Allegiant, Sun Country, Breeze, Avelo, Southwest, and JetBlue.",
    icon: "🛫",
  },
  {
    slug: "underseat-personal-item-backpacks",
    name: "Underseat Personal Item Backpacks",
    shortName: "Personal Backpacks",
    description:
      "18 × 14 × 8 and 17 × 13 × 8 clamshell, laptop, and expandable underseat backpacks built to avoid gate-check fees.",
    icon: "🎒",
  },
  {
    slug: "underseat-rolling-luggage",
    name: "Underseat Rolling Luggage",
    shortName: "Rolling Underseaters",
    description:
      "16-inch, 17-inch, and 18-inch wheeled underseaters—both 2-wheel and 4-wheel spinners—that slide beneath standard US economy seats.",
    icon: "🛞",
  },
  {
    slug: "hardside-carry-on-suitcases",
    name: "Hardside Carry-On Suitcases",
    shortName: "Hardside Spinners",
    description:
      "Polycarbonate, aluminum, and front-pocket hardside carry-on spinners with exterior dimensions measured including wheels and handles.",
    icon: "🧳",
  },
  {
    slug: "softside-carry-on-suitcases",
    name: "Softside Carry-On Suitcases",
    shortName: "Softside Rollaboards",
    description:
      "Ballistic nylon 2-wheel rollaboards and 4-wheel softside carry-ons with compressible exterior pockets for tight overhead bins.",
    icon: "💼",
  },
  {
    slug: "travel-duffels-weekenders",
    name: "Travel Duffels & Weekender Bags",
    shortName: "Duffels & Weekenders",
    description:
      "Convertible travel duffels, trolley-sleeve weekenders, and soft-structured totes that flex into tight airline sizers.",
    icon: "👜",
  },
  {
    slug: "luggage-head-to-head-comparisons",
    name: "Luggage Head-to-Head Comparisons",
    shortName: "Brand vs Brand",
    description:
      "Side-by-side exterior dimension, weight, wheel durability, and warranty comparisons between top carry-on and backpack brands.",
    icon: "⚖️",
  },
  {
    slug: "trip-length-traveler-picks",
    name: "Luggage by Trip Length & Traveler Type",
    shortName: "By Trip & Traveler",
    description:
      "Carry-on and one-bag setups tailored to 3-day business trips, 7-day one-bag travel, US-to-Europe connections, flight crew, and seniors.",
    icon: "🗺️",
  },
  {
    slug: "budget-price-tier-luggage",
    name: "Best Luggage by Budget Tier",
    shortName: "By Price Tier",
    description:
      "Airline-compliant carry-ons, backpacks, and duffels ranked by price bracket—from under $40 personal items to premium polycarbonate.",
    icon: "💵",
  },
  {
    slug: "packing-sizing-accessories",
    name: "Packing & Sizing Accessories",
    shortName: "Packing Gear",
    description:
      "Compression packing cubes, digital luggage scales, TSA locks, toiletry kits, and AirTag trackers that keep bags under size and weight limits.",
    icon: "📏",
  },
  {
    slug: "specialty-niche-carry-ons",
    name: "Specialty & Niche Carry-Ons",
    shortName: "Specialty Carry-Ons",
    description:
      "Tri-fold garment bags, CPAP and medical device bags, underseat pet carriers, and padded camera carry-on backpacks.",
    icon: "🎯",
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
);
