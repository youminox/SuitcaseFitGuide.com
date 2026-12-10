export interface DimensionLimit {
  heightIn: number;
  widthIn: number;
  depthIn: number;
  linearIn?: number;
  maxWeightLbs?: number;
  notes: string;
}

export interface AirlinePolicy {
  id: string;
  name: string;
  shortName: string;
  tier: "legacy" | "hybrid" | "ulcc";
  carryOn: DimensionLimit;
  personalItem: DimensionLimit;
  carryOnFeeNote: string;
  wheelsHandlesIncluded: boolean;
  strictness: "Moderate" | "Strict" | "Very Strict (Gate Sizer)";
  lastVerifiedDate: string;
  officialPolicyUrl: string;
}

export const AIRLINES_LAST_VERIFIED = "2026-12-09";

export const US_AIRLINES: AirlinePolicy[] = [
  {
    id: "delta",
    name: "Delta Air Lines",
    shortName: "Delta",
    tier: "legacy",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      linearIn: 45,
      notes: "22 × 14 × 9 in (56 × 35 × 23 cm) including wheels and handles. No published domestic weight limit.",
    },
    personalItem: {
      heightIn: 18,
      widthIn: 14,
      depthIn: 8,
      notes: "Must fit under the seat in front of you (approx. 18 × 14 × 8 in).",
    },
    carryOnFeeNote: "1 free carry-on + 1 personal item (including Basic Economy).",
    wheelsHandlesIncluded: true,
    strictness: "Moderate",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.delta.com/us/en/baggage/carry-on-baggage",
  },
  {
    id: "united",
    name: "United Airlines",
    shortName: "United",
    tier: "legacy",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in (56 × 35 × 23 cm) including handles and wheels.",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 10,
      depthIn: 9,
      notes: "17 × 10 × 9 in (43 × 25 × 22 cm) — one of the narrowest personal item widths among US carriers.",
    },
    carryOnFeeNote: "Free carry-on on Standard Economy+; Basic Economy gets 1 personal item only (unless Star Alliance/credit card).",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.united.com/en/us/fly/baggage/carry-on-bags.html",
  },
  {
    id: "american",
    name: "American Airlines",
    shortName: "American",
    tier: "legacy",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in (56 × 36 × 23 cm) including handles and wheels.",
    },
    personalItem: {
      heightIn: 18,
      widthIn: 14,
      depthIn: 8,
      notes: "18 × 14 × 8 in (45 × 35 × 20 cm) must fit under the seat in front of you.",
    },
    carryOnFeeNote: "1 free carry-on + 1 personal item (including Basic Economy).",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.aa.com/i18n/travel-info/baggage/carry-on-baggage.jsp",
  },
  {
    id: "alaska",
    name: "Alaska Airlines",
    shortName: "Alaska",
    tier: "legacy",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in (56 × 36 × 23 cm) including wheels and handles.",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 8,
      notes: "Must fit under the seat in front of you (standard 17 × 13 × 8 in reference).",
    },
    carryOnFeeNote: "1 free carry-on + 1 personal item on all fare classes.",
    wheelsHandlesIncluded: true,
    strictness: "Moderate",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.alaskaair.com/content/travel-info/baggage/carry-on-luggage",
  },
  {
    id: "hawaiian",
    name: "Hawaiian Airlines",
    shortName: "Hawaiian",
    tier: "legacy",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      linearIn: 45,
      maxWeightLbs: 25,
      notes: "22 × 14 × 9 in and strictly 25 lbs (11.5 kg) maximum weight.",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 8,
      notes: "Must fit cleanly beneath the seat in front of you.",
    },
    carryOnFeeNote: "1 free carry-on (up to 25 lbs) + 1 personal item.",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.hawaiianairlines.com/legal/domestic-contract-of-carriage/baggage",
  },
  {
    id: "southwest",
    name: "Southwest Airlines",
    shortName: "Southwest",
    tier: "hybrid",
    carryOn: {
      heightIn: 24,
      widthIn: 16,
      depthIn: 10,
      notes: "24 × 16 × 10 in (61 × 41 × 25 cm) — the most generous carry-on dimensions among major US carriers.",
    },
    personalItem: {
      heightIn: 18.5,
      widthIn: 13.5,
      depthIn: 8.5,
      notes: "18.5 × 13.5 × 8.5 in underseat clearance.",
    },
    carryOnFeeNote: "1 free carry-on + 1 personal item included on all fares.",
    wheelsHandlesIncluded: true,
    strictness: "Moderate",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.southwest.com/help/baggage/carryon-baggage",
  },
  {
    id: "jetblue",
    name: "JetBlue",
    shortName: "JetBlue",
    tier: "hybrid",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in (56 × 36 × 23 cm) including wheels and handles.",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 8,
      notes: "17 × 13 × 8 in (43 × 33 × 20 cm) maximum underseat size.",
    },
    carryOnFeeNote: "1 free carry-on + 1 personal item on Blue Basic and all higher fares.",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.jetblue.com/at-the-airport/baggage-information",
  },
  {
    id: "spirit",
    name: "Spirit Airlines",
    shortName: "Spirit",
    tier: "ulcc",
    carryOn: {
      heightIn: 22,
      widthIn: 18,
      depthIn: 10,
      notes: "22 × 18 × 10 in (56 × 46 × 25 cm) including handles and wheels (paid add-on on basic fares).",
    },
    personalItem: {
      heightIn: 18,
      widthIn: 14,
      depthIn: 8,
      notes: "18 × 14 × 8 in (45 × 35 × 20 cm) strictly enforced at the gate metal sizer.",
    },
    carryOnFeeNote: "Free personal item only on base fares; overhead carry-on requires fee or bundle.",
    wheelsHandlesIncluded: true,
    strictness: "Very Strict (Gate Sizer)",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://customersupport.spirit.com/en-us/category/article/KA-01143",
  },
  {
    id: "frontier",
    name: "Frontier Airlines",
    shortName: "Frontier",
    tier: "ulcc",
    carryOn: {
      heightIn: 24,
      widthIn: 16,
      depthIn: 10,
      maxWeightLbs: 35,
      notes: "24 × 16 × 10 in and max 35 lbs (paid add-on on basic fares).",
    },
    personalItem: {
      heightIn: 18,
      widthIn: 14,
      depthIn: 8,
      notes: "18 × 14 × 8 in — gate agents routinely require bags to drop freely into the metal sizer.",
    },
    carryOnFeeNote: "Free personal item only on basic fares; carry-on incurs gate/online fee.",
    wheelsHandlesIncluded: true,
    strictness: "Very Strict (Gate Sizer)",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.flyfrontier.com/travel/travel-info/bag-options/",
  },
  {
    id: "allegiant",
    name: "Allegiant Air",
    shortName: "Allegiant",
    tier: "ulcc",
    carryOn: {
      heightIn: 22,
      widthIn: 16,
      depthIn: 10,
      notes: "22 × 16 × 10 in including wheels and handles (paid add-on).",
    },
    personalItem: {
      heightIn: 18,
      widthIn: 14,
      depthIn: 8,
      notes: "18 × 14 × 8 in maximum underseat personal item.",
    },
    carryOnFeeNote: "1 free personal item (18 × 14 × 8 in); overhead carry-on requires fee.",
    wheelsHandlesIncluded: true,
    strictness: "Very Strict (Gate Sizer)",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.allegiantair.com/baggage-1",
  },
  {
    id: "suncountry",
    name: "Sun Country Airlines",
    shortName: "Sun Country",
    tier: "ulcc",
    carryOn: {
      heightIn: 24,
      widthIn: 16,
      depthIn: 11,
      maxWeightLbs: 35,
      notes: "24 × 16 × 11 in and 35 lbs max (paid add-on).",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 9,
      notes: "17 × 13 × 9 in underseat personal item limit.",
    },
    carryOnFeeNote: "Free personal item only; overhead carry-on requires purchase.",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.suncountry.com/bags-and-optional-services",
  },
  {
    id: "breeze",
    name: "Breeze Airways",
    shortName: "Breeze",
    tier: "ulcc",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in including wheels and handles (included on Nicer/Nicest, paid on Nice).",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 8,
      notes: "17 × 13 × 8 in underseat personal item limit.",
    },
    carryOnFeeNote: "Personal item free on all fares; carry-on free on Nicer/Nicest bundles.",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.flybreeze.com/support?a=Baggage-Policy---id--n0l3P27aT9G4kL2yS6n1nQ",
  },
  {
    id: "avelo",
    name: "Avelo Airlines",
    shortName: "Avelo",
    tier: "ulcc",
    carryOn: {
      heightIn: 22,
      widthIn: 14,
      depthIn: 9,
      notes: "22 × 14 × 9 in including wheels and handles (paid add-on).",
    },
    personalItem: {
      heightIn: 17,
      widthIn: 13,
      depthIn: 9,
      notes: "17 × 13 × 9 in underseat personal item limit.",
    },
    carryOnFeeNote: "1 free personal item; overhead carry-on requires fee.",
    wheelsHandlesIncluded: true,
    strictness: "Strict",
    lastVerifiedDate: "2026-12-09",
    officialPolicyUrl: "https://www.aveloair.com/bag-fees",
  },
];
