export const AMAZON_TAG_US = "suitcasefitguide-20";
export const AMAZON_TAG_ES = "suitcasefitguide-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=suitcasefitguide-20
 * - Spain & Europe (ES): amazon.es with tag=suitcasefitguide-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (tz.startsWith("Europe/Madrid") || tz.startsWith("Atlantic/Canary") || lang === "es-es") {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_GEAR_DEFAULTS: Record<string, AmazonProductRecommendation> = {
  "us-legacy-airline-carry-on": {
    id: "gear-legacy-22x14x9",
    badge: "22 × 14 × 9 Verified",
    title: "Travelpro Maxlite 5 21-Inch Carry-On Spinner",
    subtitle: "Tested exterior dimensions (21.5 × 14 × 9 in) for Delta, United & American",
    features: [
      "5.4 lbs featherweight frame maximizes overhead bin allowance",
      "High-density polyester with stain-resistant DuraGuard coating",
      "4-wheel 360-degree spinners recessed to stay under 22 in height",
    ],
    cluster: "us-legacy-airline-carry-on",
    queryUS: "Travelpro Maxlite 5 21 inch carry on spinner",
    queryES: "maleta cabina 55x35x23 ligera 4 ruedas",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$135–$175",
  },
  "us-budget-airline-bags": {
    id: "gear-budget-18x14x8",
    badge: "Spirit & Frontier Sizer Fit",
    title: "18 × 14 × 8 Personal Item Travel Backpack",
    subtitle: "Exact metal-sizer dimensions to fly free on Spirit, Frontier & Allegiant",
    features: [
      "18 × 14 × 8 in exterior profile drops cleanly into gate sizers",
      "180-degree clamshell main compartment packs 3–4 days of clothes",
      "Separate padded 15.6-inch laptop sleeve + trolley pass-through",
    ],
    cluster: "us-budget-airline-bags",
    queryUS: "18x14x8 personal item travel backpack spirit frontier",
    queryES: "mochila viaje cabina 45x35x20 bajo asiento",
    ctaLabel: "Shop 18×14×8 Bags on Amazon",
    priceRange: "$32–$58",
  },
  "underseat-personal-item-backpacks": {
    id: "gear-underseat-backpack",
    badge: "Top Underseat Pick",
    title: "Matein / Taygeer 40L Clamshell Underseat Backpack",
    subtitle: "Airline-approved 17 × 13 × 8 in personal item for tight economy seats",
    features: [
      "Fits under Delta, United, American, JetBlue & Breeze seats",
      "Compression straps cinch depth down to 7.5 in when needed",
      "Includes hideaway shoulder straps and water-resistant nylon",
    ],
    cluster: "underseat-personal-item-backpacks",
    queryUS: "underseat personal item travel backpack 17x13x8",
    queryES: "mochila cabina avion bajo asiento 40x30x20",
    ctaLabel: "Compare Underseat Backpacks on Amazon",
    priceRange: "$35–$75",
  },
  "underseat-rolling-luggage": {
    id: "gear-underseat-roller",
    badge: "Zero-Shoulder-Strain",
    title: "16-Inch Underseat Rolling Carry-On Suitcase",
    subtitle: "Wheeled 17 × 13 × 8 in underseater that slides beneath US economy seats",
    features: [
      "Recessed inline skate wheels keep total exterior height under 17.5 in",
      "Telescoping handle locks at 38 in for comfortable terminal rolling",
      "Quick-access front pocket for boarding pass, tablet, and chargers",
    ],
    cluster: "underseat-rolling-luggage",
    queryUS: "16 inch underseat rolling carry on luggage",
    queryES: "maleta bajo asiento con ruedas 40x30x20",
    ctaLabel: "Check Rolling Underseaters on Amazon",
    priceRange: "$68–$130",
  },
  "hardside-carry-on-suitcases": {
    id: "gear-hardside-poly",
    badge: "Polycarbonate Shell",
    title: "Samsonite Freeform 21-Inch Hardside Carry-On Spinner",
    subtitle: "100% polypropylene/polycarbonate shell with recessed TSA lock",
    features: [
      "21.25 × 14 × 9 in unexpanded profile passes 22 × 14 × 9 sizers",
      "Dual-spinner wheels tested for rough airport concourses",
      "Cross-ribbon interior compression and zippered divider",
    ],
    cluster: "hardside-carry-on-suitcases",
    queryUS: "Samsonite Freeform 21 inch hardside carry on",
    queryES: "Samsonite maleta cabina rigida 55x35x23",
    ctaLabel: "Compare Hardside Carry-Ons on Amazon",
    priceRange: "$130–$195",
  },
  "softside-carry-on-suitcases": {
    id: "gear-softside-rollaboard",
    badge: "Crew Favorite",
    title: "Travelpro Platinum Elite 21-Inch Softside Carry-On",
    subtitle: "High-denier ballistic nylon with precision-glide 8-wheel spinners",
    features: [
      "Compressible soft front pockets squeeze into tight regional overhead bins",
      "Built-in suiter folder keeps 2–3 dress shirts wrinkle-free",
      "External USB port and dedicated powerbank pocket",
    ],
    cluster: "softside-carry-on-suitcases",
    queryUS: "Travelpro Platinum Elite 21 inch softside carry on",
    queryES: "maleta cabina blanda nylon balistico 55x35x23",
    ctaLabel: "Shop Softside Carry-Ons on Amazon",
    priceRange: "$190–$320",
  },
  "travel-duffels-weekenders": {
    id: "gear-duffel-weekender",
    badge: "Flexible Sizer Fit",
    title: "Trolley-Sleeve Weekender Duffel Bag (35L)",
    subtitle: "Soft-sided carry-on duffel that compresses into tight overhead or underseat spaces",
    features: [
      "18 × 13 × 8.5 in soft silhouette flexes into strict gate sizers",
      "Dedicated ventilated shoe compartment + padded laptop sleeve",
      "Pass-through luggage strap locks securely onto roller handles",
    ],
    cluster: "travel-duffels-weekenders",
    queryUS: "carry on weekender duffel bag with trolley sleeve",
    queryES: "bolsa viaje cabina fin de semana con banda maleta",
    ctaLabel: "Compare Travel Duffels on Amazon",
    priceRange: "$34–$79",
  },
  "luggage-head-to-head-comparisons": {
    id: "gear-comparison-pick",
    badge: "Top-Rated Match",
    title: "22 × 14 × 9 Airline-Verified Polycarbonate Carry-On",
    subtitle: "Compare top-rated carry-on spinners and one-bag backpacks side by side",
    features: [
      "Verified exterior height under 22.0 in including top handle and wheels",
      "Lightweight 6.2–7.5 lb shell leaves more room for packed clothing",
      "Backed by multi-year shell and wheel warranties",
    ],
    cluster: "luggage-head-to-head-comparisons",
    queryUS: "best 22x14x9 carry on luggage spinner",
    queryES: "mejor maleta cabina 55x40x20 policarbonato",
    ctaLabel: "Compare Top Carry-Ons on Amazon",
    priceRange: "$110–$260",
  },
  "trip-length-traveler-picks": {
    id: "gear-onebag-40l",
    badge: "One-Bag Travel",
    title: "Osprey Farpoint 40L Carry-On Travel Pack",
    subtitle: "21.5 × 14 × 9 in ergonomic pack built for 5–7 day carry-on-only trips",
    features: [
      "Stowable harness & hipbelt convert it into a clean overhead duffel",
      "External StraightJacket compression straps shrink pack depth",
      "Internal padded 16-inch laptop sleeve and lockable main zippers",
    ],
    cluster: "trip-length-traveler-picks",
    queryUS: "Osprey Farpoint 40 travel backpack carry on",
    queryES: "Osprey Farpoint 40 mochila viaje cabina",
    ctaLabel: "Check 40L Travel Packs on Amazon",
    priceRange: "$155–$195",
  },
  "budget-price-tier-luggage": {
    id: "gear-budget-tier",
    badge: "Best Value Under $80",
    title: "Amazon Basics / Coolife 20-Inch Hardside Carry-On",
    subtitle: "Affordable ABS/PC hardshell spinner sized for domestic US overhead bins",
    features: [
      "21.5 × 14.5 × 9 in exterior profile fits Southwest, Spirit, Delta & AA",
      "360-degree spinner wheels and telescoping push-button handle",
      "Interior zippered divider with mesh accessory pockets",
    ],
    cluster: "budget-price-tier-luggage",
    queryUS: "budget hardside carry on luggage 20 inch under 80",
    queryES: "maleta cabina barata 55x40x20 rigida",
    ctaLabel: "Shop Budget Carry-Ons on Amazon",
    priceRange: "$49–$79",
  },
  "packing-sizing-accessories": {
    id: "gear-compression-cubes",
    badge: "Save 30% Bag Depth",
    title: "6-Piece Compression Packing Cubes + Digital Luggage Scale",
    subtitle: "Keep softside bags and backpacks slim enough to pass strict sizers",
    features: [
      "Dual-zipper compression flattens sweaters and jeans by up to 35%",
      "Ripstop mesh tops let you spot outfits without unpacking",
      "Includes compact digital scale to verify 25 lb / 35 lb airline limits",
    ],
    cluster: "packing-sizing-accessories",
    queryUS: "compression packing cubes luggage scale travel set",
    queryES: "bolsas compresion maleta bascula equipaje digital",
    ctaLabel: "Shop Packing Cubes on Amazon",
    priceRange: "$22–$38",
  },
  "specialty-niche-carry-ons": {
    id: "gear-garment-cpap",
    badge: "Specialty Carry-On",
    title: "Convertible Garment Duffel Carry-On Bag (22 × 14 × 9)",
    subtitle: "2-in-1 hanging suit carrier and carry-on duffel for weddings & business",
    features: [
      "Holds 2–3 suits wrinkle-free while folding to 21.5 × 14 × 9 in",
      "Dedicated side shoe pocket and tie/collar organizers",
      "Overhead-compliant on all major US legacy and hybrid airlines",
    ],
    cluster: "specialty-niche-carry-ons",
    queryUS: "convertible garment duffel carry on bag 22x14x9",
    queryES: "bolsa portatrajes cabina avion plegable",
    ctaLabel: "Check Specialty Carry-Ons on Amazon",
    priceRange: "$48–$95",
  },
};

export function getClusterGear(cluster: string): AmazonProductRecommendation {
  return CLUSTER_GEAR_DEFAULTS[cluster] || CLUSTER_GEAR_DEFAULTS["us-legacy-airline-carry-on"];
}
