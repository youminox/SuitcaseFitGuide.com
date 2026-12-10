#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (1,500 transactional + 100 informational = 1,600 unique items)
 * in compact JSONL format (1 JSON object per line) with 0% keyword cannibalization.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const items = [];
const seenSlugs = new Set();
const seenKeywords = new Set();

function addItem(entry) {
  const slug = slugify(entry.slug);
  const kw = entry.primaryKeyword.toLowerCase().trim();
  if (seenSlugs.has(slug)) {
    throw new Error(`Duplicate slug detected: ${slug}`);
  }
  if (seenKeywords.has(kw)) {
    throw new Error(`Duplicate primaryKeyword detected: ${kw}`);
  }
  seenSlugs.add(slug);
  seenKeywords.add(kw);
  items.push({
    id: items.length + 1,
    ...entry,
    slug,
    primaryKeyword: kw,
    status: "pending",
  });
}

// ============================================================================
// 1. US LEGACY AIRLINE CARRY-ON (150 transactional + 12 informational)
// ============================================================================
{
  const cluster = "us-legacy-airline-carry-on";
  const airlines = ["Delta Air Lines", "United Airlines", "American Airlines", "Alaska Airlines", "Hawaiian Airlines"];
  const bagTypes = [
    "hardside spinner carry-on",
    "softside rollaboard suitcase",
    "front-pocket laptop carry-on",
    "lightweight 2-wheel carry-on",
    "expandable 22x14x9 suitcase",
    "aluminum frame carry-on",
  ];
  const modifiers = [
    "for Basic Economy fares",
    "for regional jet overhead bins",
    "for multi-city domestic flights",
    "for overhead bin tight fits",
    "for frequent flyer status travelers",
  ];
  let count = 0;
  for (const airline of airlines) {
    for (const bag of bagTypes) {
      for (const mod of modifiers) {
        if (count >= 150) break;
        const kw = `best ${bag} for ${airline} ${mod}`;
        const title = `Best ${bag.replace(/\b\w/g, (c) => c.toUpperCase())} for ${airline} ${mod} (22x14x9 Verified)`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${bag}-for-${airline}-${mod}`,
          primaryKeyword: kw,
          searchIntentSummary: `Commercial buyer guide comparing ${bag} models verified within ${airline} 22x14x9 exterior limits ${mod}.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${bag} compliant with ${airline}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Realistic travel photography of a ${bag} sized for ${airline} boarding ${mod}`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["do-delta-carry-on-dimensions-include-wheels-and-handles", "do delta carry on dimensions include wheels and handles", "Do Delta Carry-On Dimensions Include Wheels and Handles? (Exact Rules)"],
    ["united-airlines-basic-economy-carry-on-vs-personal-item-rules", "united airlines basic economy carry on vs personal item rules", "United Airlines Basic Economy Carry-On vs. Personal Item Rules Explained"],
    ["american-airlines-22x14x9-sizer-how-strict-are-gate-agents", "american airlines 22x14x9 sizer strictness", "American Airlines 22x14x9 Sizer: How Strict Are Gate Agents?"],
    ["alaska-airlines-carry-on-size-rules-for-regional-horizon-flights", "alaska airlines carry on size rules regional flights", "Alaska Airlines Carry-On Size Rules for Regional Horizon Flights"],
    ["hawaiian-airlines-25-lb-carry-on-weight-limit-explained", "hawaiian airlines 25 lb carry on weight limit", "Hawaiian Airlines 25 lb Carry-On Weight Limit: How It Is Enforced"],
    ["how-to-measure-carry-on-luggage-wheels-and-handles-accurately", "how to measure carry on luggage wheels and handles", "How to Measure Carry-On Luggage Including Wheels and Handles at Home"],
    ["linear-inches-formula-45-inch-carry-on-limit-explained", "45 linear inches carry on limit explained", "45 Linear Inches Explained: Why H+W+D Still Fails Some Gate Sizers"],
    ["will-a-22-5-inch-carry-on-fit-delta-or-american-overhead-bins", "will a 22.5 inch carry on fit delta or american", "Will a 22.5-Inch Carry-On Fit Delta or American Airlines Overhead Bins?"],
    ["why-softside-carry-ons-pass-metal-sizers-better-than-hardside", "softside vs hardside carry on metal sizer fit", "Why Softside Carry-Ons Pass Metal Sizers More Easily Than Hardside Shells"],
    ["crj-200-and-erj-145-regional-jet-valet-gate-check-rules", "regional jet crj 200 carry on valet check rules", "CRJ-200 & ERJ-145 Regional Jet Carry-On Valet Gate-Check Rules"],
    ["airline-carry-on-expansion-zippers-risk-at-the-boarding-gate", "carry on expansion zipper airline sizer risk", "Should You Unzip Your Carry-On Expander Before Boarding US Legacy Airlines?"],
    ["how-often-us-legacy-airlines-update-carry-on-baggage-limits", "how often us airlines change carry on limits", "How Often Do US Legacy Airlines Change Carry-On Dimensions? (Dated Log)"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Educational policy & measurement guide answering "${kw}" with exact inch/cm tolerances.`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "22x14x9 legacy airline compliant carry-on",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 2. US BUDGET AIRLINE BAGS (160 transactional + 14 informational)
// ============================================================================
{
  const cluster = "us-budget-airline-bags";
  const airlines = ["Spirit Airlines", "Frontier Airlines", "Allegiant Air", "Sun Country", "Breeze Airways", "Avelo Airlines", "Southwest Airlines", "JetBlue"];
  const bagTypes = [
    "personal item backpack",
    "underseat duffel bag",
    "paid overhead carry-on suitcase",
    "collapsible travel tote",
    "underseat rolling bag",
  ];
  const modifiers = [
    "built for metal gate sizers",
    "with padded laptop sleeve",
    "for 3-day weekend trips",
    "with trolley pass-through strap",
  ];
  let count = 0;
  for (const airline of airlines) {
    for (const bag of bagTypes) {
      for (const mod of modifiers) {
        if (count >= 160) break;
        const kw = `best ${bag} for ${airline} ${mod}`;
        const title = `Best ${bag.replace(/\b\w/g, (c) => c.toUpperCase())} for ${airline} ${mod}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${bag}-for-${airline}-${mod}`,
          primaryKeyword: kw,
          searchIntentSummary: `Commercial comparison of ${bag} options tested for ${airline} sizer compliance ${mod}.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${airline} compliant ${bag}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Editorial photo of a ${bag} packed for ${airline} boarding ${mod}`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["spirit-airlines-18x14x8-personal-item-sizer-rules-explained", "spirit airlines 18x14x8 personal item sizer rules", "Spirit Airlines 18x14x8 Personal Item Sizer: Exact Rules & Gate Fee Triggers"],
    ["frontier-airlines-personal-item-vs-carry-on-dimensions-and-35-lb-limit", "frontier airlines personal item vs carry on 35 lb limit", "Frontier Airlines Personal Item vs. Carry-On Dimensions & 35 lb Limit"],
    ["allegiant-air-18x14x8-personal-item-policy-what-fits-free", "allegiant air 18x14x8 personal item policy", "Allegiant Air 18x14x8 Personal Item Policy: What Actually Fits for Free"],
    ["sun-country-17x13x9-personal-item-and-24x16x11-carry-on-guide", "sun country personal item and carry on dimensions", "Sun Country 17x13x9 Personal Item & 24x16x11 Carry-On Rules Explained"],
    ["breeze-airways-nice-vs-nicer-carry-on-and-personal-item-rules", "breeze airways nice vs nicer baggage rules", "Breeze Airways Nice vs. Nicer Fares: Carry-On & Personal Item Size Rules"],
    ["avelo-airlines-17x13x9-personal-item-vs-paid-carry-on-guide", "avelo airlines personal item size rules", "Avelo Airlines 17x13x9 Personal Item vs. Paid Carry-On Size Guide"],
    ["southwest-airlines-24x16x10-carry-on-size-why-it-is-larger", "southwest airlines 24x16x10 carry on size limit", "Southwest Airlines 24x16x10 Carry-On Limit: Why It Fits More Bags"],
    ["jetblue-blue-basic-carry-on-and-17x13x8-personal-item-rules", "jetblue blue basic carry on and personal item rules", "JetBlue Blue Basic Carry-On & 17x13x8 Personal Item Rules Explained"],
    ["how-to-pack-a-40l-backpack-to-pass-an-18x14x8-gate-sizer", "how to pack a 40l backpack for 18x14x8 sizer", "How to Pack a 40L Backpack So It Drops Freely Into an 18x14x8 Sizer"],
    ["budget-airline-gate-check-fees-comparison-spirit-frontier-allegiant", "budget airline gate check fees comparison", "Budget Airline Gate-Check Fees Compared: Spirit vs. Frontier vs. Allegiant"],
    ["can-you-wear-a-neck-pillow-or-jacket-through-budget-airline-boarding", "neck pillow hack budget airline personal item", "Do Neck Pillows and Jackets Count Toward Budget Airline Personal Item Limits?"],
    ["soft-vs-structured-backpacks-in-frontier-metal-bag-sizers", "soft vs structured backpack frontier sizer", "Soft vs. Structured Backpacks in Frontier's Metal Bag Sizer: Which Wins?"],
    ["how-much-space-do-you-lose-with-a-17x13x8-vs-18x14x8-personal-item", "17x13x8 vs 18x14x8 personal item volume math", "17x13x8 vs. 18x14x8 Personal Item: Exact Cubic Inch Volume Difference"],
    ["are-duty-free-and-airport-food-bags-exempt-from-personal-item-limits", "airport shopping bag exempt from personal item limit", "Do Airport Food & Duty-Free Bags Count as a Second Personal Item?"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Informational policy & sizing guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "budget airline 18x14x8 personal item bag",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 3. UNDERSEAT PERSONAL ITEM BACKPACKS (160 transactional + 10 informational)
// ============================================================================
{
  const cluster = "underseat-personal-item-backpacks";
  const sizes = ["18x14x8", "17x13x8", "17x10x9", "16x12x8"];
  const styles = ["clamshell travel backpack", "laptop commuter backpack", "expandable daypack", "convertible backpack", "minimalist one-bag pack"];
  const useCases = [
    "for 2-day flights",
    "for 4-day trips",
    "with 15-inch laptop compartment",
    "with 17-inch laptop sleeve",
    "with external compression straps",
    "with side water bottle pocket",
    "with anti-theft back pocket",
    "with luggage trolley sleeve",
  ];
  let count = 0;
  for (const sz of sizes) {
    for (const st of styles) {
      for (const uc of useCases) {
        if (count >= 160) break;
        const kw = `best ${sz} ${st} ${uc}`;
        const title = `Best ${sz} ${st.replace(/\b\w/g, (c) => c.toUpperCase())} ${uc}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${sz}-${st}-${uc}`,
          primaryKeyword: kw,
          searchIntentSummary: `Buyer guide comparing ${sz} ${st} options ${uc} for US underseat travel.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${sz} ${st}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Travel photo of a ${sz} ${st} ${uc} placed beside an airplane seat`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["how-many-liters-fit-inside-an-18x14x8-underseat-backpack", "how many liters is 18x14x8 backpack", "How Many Liters Fit Inside an 18x14x8 Underseat Backpack? (28L–33L Math)"],
    ["united-17x10x9-personal-item-width-why-wide-backpacks-fail", "united 17x10x9 personal item width limit", "United's 17x10x9 Personal Item Width Limit: Why Standard Backpacks Fail"],
    ["underseat-clearance-under-aisle-vs-window-vs-middle-seats", "airplane underseat space aisle vs window vs middle", "Airplane Underseat Clearance: Aisle vs. Window vs. Middle Seat Widths"],
    ["bulkhead-row-personal-item-rules-why-you-cant-store-under-seat", "bulkhead seat personal item storage rules", "Bulkhead Seat Rules: Where Does Your Personal Item Go During Takeoff?"],
    ["clamshell-vs-top-loading-backpacks-for-compact-underseat-packing", "clamshell vs top loading backpack underseat", "Clamshell vs. Top-Loading Backpacks for Maximizing Underseat Space"],
    ["how-a-16-inch-laptop-affects-backpack-height-in-airline-sizers", "16 inch laptop backpack airline sizer fit", "How a 16-Inch Laptop Spine Affects Backpack Height in Airline Metal Sizers"],
    ["underseat-backpacks-on-regional-jets-crj-700-and-e175-clearance", "regional jet underseat backpack clearance", "Underseat Backpack Clearance on Regional Jets (CRJ-700, CRJ-900, E175)"],
    ["how-to-cinch-compression-straps-without-warping-zippers", "backpack compression straps packing tips", "How to Use Backpack Compression Straps to Shave 1.5 Inches of Depth"],
    ["tsa-checkpoint-friendly-laptop-sleeves-do-they-add-unneeded-depth", "tsa laptop sleeve backpack thickness", "Do TSA Lay-Flat Laptop Sleeves Add Unnecessary Depth to Underseat Packs?"],
    ["weight-distribution-in-underseat-backpacks-for-long-terminal-walks", "underseat backpack shoulder strap ergonomics", "Weight Distribution in Loaded Underseat Backpacks for Long Layovers"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Technical sizing & packing guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "18x14x8 underseat travel backpack",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 4. UNDERSEAT ROLLING LUGGAGE (130 transactional + 8 informational)
// ============================================================================
{
  const cluster = "underseat-rolling-luggage";
  const wheelSizes = ["15-inch", "16-inch", "17-inch", "18-inch"];
  const configurations = ["2-wheel underseat roller", "4-wheel underseat spinner", "hardside underseat roller", "softside underseat tote", "padded laptop underseater"];
  const audiences = [
    "for Delta and American flights",
    "for United 17x10x9 limits",
    "for Spirit and Frontier personal item",
    "for seniors and bad backs",
    "for business overnighters",
    "with USB charging port",
    "with wide stable wheelbase",
  ];
  let count = 0;
  for (const ws of wheelSizes) {
    for (const cfg of configurations) {
      for (const aud of audiences) {
        if (count >= 130) break;
        const kw = `best ${ws} ${cfg} ${aud}`;
        const title = `Best ${ws} ${cfg.replace(/\b\w/g, (c) => c.toUpperCase())} ${aud}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${ws}-${cfg}-${aud}`,
          primaryKeyword: kw,
          searchIntentSummary: `Comparison of ${ws} ${cfg} bags sized for underseat storage ${aud}.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${ws} ${cfg}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Photo of a ${ws} ${cfg} rolling smoothly across an airport concourse`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["why-most-16-inch-underseat-rollers-fail-united-17x10x9-sizer", "why underseat rollers fail united 17x10x9", "Why Most 16-Inch Underseat Rollers Fail United's 17x10x9 Personal Item Limit"],
    ["2-wheel-inline-vs-4-wheel-spinner-underseat-volume-loss", "2 wheel vs 4 wheel underseat luggage interior space", "2-Wheel Inline vs. 4-Wheel Spinner Underseaters: How Much Space Wheels Steal"],
    ["do-underseat-rolling-bags-fit-under-window-seats-with-entertainment-boxes", "underseat roller under window seat entertainment box", "Will an Underseat Rolling Bag Fit Under Seats With IFE Entertainment Boxes?"],
    ["how-telescoping-handle-tubes-reduce-underseat-packing-capacity", "telescoping handle interior space loss luggage", "How Telescoping Handle Tubes Reduce Interior Capacity in Small Underseaters"],
    ["spirit-and-frontier-underseat-roller-wheel-height-traps", "spirit frontier underseat roller wheel height", "Spirit & Frontier Underseat Roller Traps: Measuring Wheel Protrusion"],
    ["underseat-rolling-tote-vs-underseat-backpack-weight-comparison", "underseat rolling bag vs backpack weight", "Underseat Rolling Tote vs. Backpack: Empty Weight & Packing Volume Compared"],
    ["can-you-place-an-underseat-roller-wheels-first-or-handle-first", "how to orient underseat roller under airplane seat", "Wheels First or Handle First? How to Slide a Rolling Underseater Under Your Seat"],
    ["repairing-and-replacing-worn-inline-skate-wheels-on-underseaters", "replace inline skate wheels underseat luggage", "How Recessed Inline Wheels Hold Up vs. Exposed Spinner Casters"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Technical guide explaining "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "16-inch underseat rolling carry-on",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 5. HARDSIDE CARRY-ON SUITCASES (140 transactional + 8 informational)
// ============================================================================
{
  const cluster = "hardside-carry-on-suitcases";
  const shells = ["polycarbonate", "aluminum frame", "ABS hardshell", "textured scratch-resistant", "front-opening hardside"];
  const sizes = ["19-inch international", "20-inch compact", "21-inch domestic", "22-inch maximum"];
  const features = [
    "with TSA combination lock",
    "with Hinomoto silent wheels",
    "with padded front laptop pocket",
    "without expansion zipper",
    "under 6.5 lbs empty weight",
    "with dual compression dividers",
    "with USB-C power pass-through",
  ];
  let count = 0;
  for (const sh of shells) {
    for (const sz of sizes) {
      for (const ft of features) {
        if (count >= 140) break;
        const kw = `best ${sz} ${sh} carry on suitcase ${ft}`;
        const title = `Best ${sz} ${sh.replace(/\b\w/g, (c) => c.toUpperCase())} Carry-On Suitcase ${ft}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${sz}-${sh}-carry-on-${ft}`,
          primaryKeyword: kw,
          searchIntentSummary: `Commercial review of ${sz} ${sh} carry-on spinners ${ft} with verified exterior dimensions.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${sz} ${sh} carry-on`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Studio-grade travel photo of a ${sz} ${sh} carry-on suitcase ${ft}`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["polycarbonate-vs-abs-vs-polypropylene-carry-on-shell-durability", "polycarbonate vs abs vs polypropylene luggage", "Polycarbonate vs. ABS vs. Polypropylene: Which Hardside Carry-On Shell Lasts?"],
    ["why-21-inch-hardside-spinners-often-measure-22-5-inches-exterior", "21 inch suitcase actual exterior height with wheels", "Why '21-Inch' Hardside Spinners Often Measure 22.5+ Inches With Wheels"],
    ["zipperless-aluminum-frame-vs-zippered-hardside-carry-on-weight", "aluminum frame vs zippered hardside carry on", "Zipperless Aluminum-Frame vs. Zippered Hardside Carry-Ons: Weight & Security"],
    ["front-pocket-hardside-carry-ons-how-much-main-compartment-depth-is-lost", "front pocket hardside carry on interior space", "Front-Pocket Hardside Carry-Ons: How Much Main Packing Depth Do You Lose?"],
    ["can-hardside-luggage-flex-into-a-tight-22x14x9-metal-sizer", "can hardside luggage flex into airline sizer", "Can a Hardside Polycarbonate Carry-On Flex Into a Tight 22x14x9 Metal Sizer?"],
    ["50-50-clamshell-packing-vs-deep-bucket-hardside-carry-ons", "50 50 split vs deep bucket carry on packing", "50/50 Split Opening vs. Deep-Bucket Hardside Carry-Ons for Hotel Rooms"],
    ["how-to-prevent-cracked-corners-on-gate-checked-hardside-carry-ons", "prevent cracked corners gate checked carry on", "How to Prevent Cracked Corners If Your Hardside Carry-On Gets Gate-Checked"],
    ["hinged-vs-recessed-spinner-wheels-on-22x14x9-suitcases", "recessed vs external spinner wheels carry on", "Recessed vs. External Spinner Wheels: Saving 1.5 Inches of Exterior Height"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Material & dimension guide answering "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "21-inch polycarbonate carry-on spinner",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 6. SOFTSIDE CARRY-ON SUITCASES (120 transactional + 8 informational)
// ============================================================================
{
  const cluster = "softside-carry-on-suitcases";
  const fabrics = ["ballistic nylon", "Cordura fabric", "recycled ripstop", "water-resistant polyester"];
  const frames = ["2-wheel rollaboard", "4-wheel spinner", "8-wheel dual-spinner", "convertible wheeled backpack"];
  const perks = [
    "with built-in suiter",
    "with quick-access laptop sleeve",
    "under 5.5 lbs ultralight",
    "for regional overhead bins",
    "with reinforced corner guards",
    "with exterior boarding pockets",
    "with heavy-duty YKK zippers",
    "for 5-day business travel",
  ];
  let count = 0;
  for (const fb of fabrics) {
    for (const fr of frames) {
      for (const pk of perks) {
        if (count >= 120) break;
        const kw = `best ${fb} ${fr} carry on ${pk}`;
        const title = `Best ${fb.replace(/\b\w/g, (c) => c.toUpperCase())} ${fr.replace(/\b\w/g, (c) => c.toUpperCase())} Carry-On ${pk}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${fb}-${fr}-carry-on-${pk}`,
          primaryKeyword: kw,
          searchIntentSummary: `Commercial review of ${fb} ${fr} carry-ons ${pk} tested for US airlines.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${fb} ${fr} carry-on`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Editorial photo of a ${fb} ${fr} carry-on suitcase ${pk}`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["1680d-ballistic-nylon-vs-600d-polyester-softside-luggage-wear", "1680d ballistic nylon vs 600d polyester luggage", "1680D Ballistic Nylon vs. 600D Polyester: Softside Luggage Abrasion Guide"],
    ["2-wheel-rollaboard-vs-4-wheel-spinner-for-city-sidewalks-and-cobblestones", "2 wheel rollaboard vs 4 wheel spinner", "2-Wheel Rollaboard vs. 4-Wheel Spinner: Capacity, Curb Handling & Gate Fit"],
    ["how-overstuffing-front-softside-pockets-violates-9-inch-depth-limits", "softside carry on front pocket bulging 9 inch depth", "How Overstuffing Front Softside Pockets Pushes Carry-Ons Past 9-Inch Depth"],
    ["built-in-suiter-garment-folders-do-they-keep-blazers-wrinkle-free", "built in luggage suiter vs garment bag", "Do Built-In Carry-On Suiters Actually Keep Suits Wrinkle-Free?"],
    ["why-flight-attendants-and-pilots-prefer-softside-2-wheel-rollaboards", "why pilots use 2 wheel softside rollaboards", "Why Flight Crews Prefer 2-Wheel Softside Rollaboards Over Hardside Spinners"],
    ["cleaning-and-waterproofing-softside-nylon-carry-ons-after-rainy-tarmacs", "how to clean and waterproof softside nylon luggage", "How to Clean & Waterproof Softside Nylon Carry-Ons After Rainy Gate Checks"],
    ["single-pole-vs-dual-tube-telescoping-handles-in-softside-bags", "single pole vs dual tube luggage handle", "Single-Pole vs. Dual-Tube Telescoping Handles: Wobble & Trolley Sleeve Fit"],
    ["softside-carry-on-gusset-expansion-when-to-use-it-safely", "softside carry on expansion gusset airline rules", "When Can You Safely Expand a Softside Carry-On Without Gate Fees?"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Softside luggage engineering & fit guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "21-inch ballistic nylon softside carry-on",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 7. TRAVEL DUFFELS & WEEKENDERS (130 transactional + 8 informational)
// ============================================================================
{
  const cluster = "travel-duffels-weekenders";
  const types = ["weekender duffel bag", "convertible backpack duffel", "trolley-sleeve travel tote", "waterproof TPU duffel", "waxed canvas weekender"];
  const capacities = ["25L personal item", "35L compact carry-on", "40L overhead", "45L Southwest compliant"];
  const features = [
    "with ventilated shoe compartment",
    "with padded laptop divider",
    "with detachable shoulder strap",
    "for gym-to-airport travel",
    "for road-and-flight combos",
    "with wide-mouth doctor-bag opening",
    "with exterior quick-stash pockets",
  ];
  let count = 0;
  for (const tp of types) {
    for (const cap of capacities) {
      for (const ft of features) {
        if (count >= 130) break;
        const kw = `best ${cap} ${tp} ${ft}`;
        const title = `Best ${cap} ${tp.replace(/\b\w/g, (c) => c.toUpperCase())} ${ft}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${cap}-${tp}-${ft}`,
          primaryKeyword: kw,
          searchIntentSummary: `Buyer guide comparing ${cap} ${tp} bags ${ft} for airline carry-on compliance.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${cap} ${tp}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Travel photography of a ${cap} ${tp} ${ft} ready for boarding`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["cylindrical-duffel-vs-rectangular-weekender-in-airline-sizers", "cylindrical duffel vs rectangular weekender sizer", "Cylindrical Duffel vs. Rectangular Weekender: Which Fits Overhead Bins Better?"],
    ["40l-duffel-vs-45l-duffel-which-exceeds-22x14x9-carry-on-limits", "40l vs 45l duffel carry on size limit", "40L vs. 45L Travel Duffels: When Soft Bags Exceed 22x14x9 Limits"],
    ["trolley-sleeve-width-check-will-your-weekender-slide-over-wide-handles", "trolley sleeve luggage handle compatibility", "Trolley Sleeve Sizing: Will Your Weekender Slide Over Wide Dual-Tube Handles?"],
    ["how-to-pack-a-weekender-with-shoes-without-crushing-shirts", "how to pack shoes in weekender duffel", "How to Pack Shoes Inside a Carry-On Weekender Without Exceeding 9-Inch Depth"],
    ["shoulder-strap-hardware-metal-d-rings-vs-plastic-clips-under-25-lbs", "duffel bag strap metal vs plastic clips", "Metal D-Rings vs. Plastic Clips: Duffel Strap Failure Points at 25+ lbs"],
    ["when-a-partially-filled-45l-duffel-passes-an-18x14x8-personal-item-sizer", "partially filled duffel personal item sizer", "Can a Partially Packed 45L Duffel Legally Pass an 18x14x8 Personal Item Sizer?"],
    ["tpu-coated-tarpaulin-vs-waxed-canvas-weight-for-carry-on-duffels", "tpu tarpaulin vs waxed canvas duffel weight", "TPU Tarpaulin vs. Waxed Canvas Duffels: Empty Weight & Rain Protection"],
    ["folding-a-packable-duffel-inside-your-carry-on-for-souvenir-returns", "packable duffel inside carry on return flight", "Using a Packable Duffel Inside Your Carry-On for Return-Flight Shopping"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Duffel & weekender sizing guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "35L trolley-sleeve weekender duffel",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 8. LUGGAGE HEAD-TO-HEAD COMPARISONS (140 transactional + 6 informational)
// ============================================================================
{
  const cluster = "luggage-head-to-head-comparisons";
  const pairs = [
    ["Away Carry-On", "Monos Carry-On"],
    ["Away Bigger Carry-On", "Monos Carry-On Plus"],
    ["Travelpro Maxlite 5", "Travelpro Platinum Elite"],
    ["Travelpro Maxlite 5", "Samsonite Freeform"],
    ["Samsonite Omni PC", "Samsonite Winfield 2"],
    ["Briggs and Riley Baseline", "Travelpro Platinum Elite"],
    ["Briggs and Riley ZDX", "Tumi Alpha 3"],
    ["Delsey Paris Helium Aero", "Samsonite Freeform"],
    ["Beis Carry-On Roller", "Monos Carry-On"],
    ["Beis Weekender", "Calpak Luka Duffel"],
    ["Osprey Farpoint 40", "Cotopaxi Allpa 35"],
    ["Osprey Daylite 26+6", "Patagonia Black Hole Mini MLC 30"],
    ["Patagonia Black Hole 40L", "North Face Base Camp Voyager 42L"],
    ["Peak Design Travel Backpack 45L", "Nomatic Travel Pack 40L"],
    ["Aer Travel Pack 3 Small", "Tortuga Travel Backpack Lite 40L"],
    ["Calpak Ambeur", "Coolife Hardshell Carry-On"],
    ["American Tourister Moonlight", "Amazon Basics Hardside 20"],
    ["July Carry On", "Quince Carry-On Hard Shell"],
    ["Level8 Elegance", "Carl Friedrik The Carry-On"],
    ["Rimowa Essential Cabin", "Away Aluminum Carry-On"],
  ];
  const angles = [
    "for US domestic carry-on limits",
    "exterior dimensions and wheel height",
    "weight and packing capacity",
    "durability and warranty value",
    "for Spirit and Frontier travelers",
    "for overhead bin tight fits",
    "price-to-performance breakdown",
  ];
  let count = 0;
  for (const [a, b] of pairs) {
    for (const ang of angles) {
      if (count >= 140) break;
      const kw = `${a} vs ${b} ${ang}`;
      const title = `${a} vs. ${b}: ${ang.replace(/\b\w/g, (c) => c.toUpperCase())}`;
      addItem({
        type: "transactional",
        cluster,
        slug: `${a}-vs-${b}-${ang}`,
        primaryKeyword: kw,
        searchIntentSummary: `Head-to-head comparison of ${a} vs ${b} focusing on ${ang}.`,
        title,
        targetTransactionalSlug: null,
        amazonProductFocus: `${a} vs ${b} carry-on`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: `Side-by-side travel comparison scene of two carry-on bags representing ${a} and ${b}`,
      });
      count++;
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["standard-carry-on-vs-bigger-carry-on-which-fails-us-sizers", "standard carry on vs bigger carry on airline sizers", "Standard 21.7-Inch vs. 'Bigger' 22.7-Inch Carry-Ons: Which Airlines Reject Them?"],
    ["how-brands-measure-exterior-vs-interior-luggage-dimensions", "exterior vs interior luggage dimensions discrepancy", "Why Luggage Brand Spec Sheets Disagree With Real Tape-Measure Exterior Sizes"],
    ["30l-vs-35l-vs-40l-travel-backpacks-comparing-depth-in-inches", "30l vs 35l vs 40l backpack depth inches", "30L vs. 35L vs. 40L Travel Backpacks: Real Packed Depth in Inches"],
    ["lifetime-luggage-warranties-what-airline-damage-is-actually-covered", "lifetime luggage warranty airline damage coverage", "Airline Damage vs. Manufacturing Defects: What Luggage Warranties Actually Cover"],
    ["spinner-wheel-diameter-50mm-vs-60mm-height-impact", "50mm vs 60mm luggage spinner wheel height", "50mm vs. 60mm Spinner Wheels: Roll Smoothness vs. Total Height Risk"],
    ["cubic-inch-volume-vs-liter-ratings-in-luggage-comparisons", "luggage liters vs cubic inches conversion", "Liters vs. Cubic Inches: Why Two 22x14x9 Suitcases Hold Different Amounts"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Comparison methodology guide explaining "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "22x14x9 polycarbonate carry-on",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 9. TRIP LENGTH & TRAVELER PICKS (120 transactional + 8 informational)
// ============================================================================
{
  const cluster = "trip-length-traveler-picks";
  const trips = [
    "2-day business trip",
    "3-day weekend flight",
    "5-day domestic trip",
    "7-day one-bag trip",
    "10-day international carry-on",
    "US-to-Europe connecting flight",
  ];
  const travelers = [
    "for tall travelers",
    "for petite travelers",
    "for senior travelers",
    "for solo women travelers",
    "for remote digital nomads",
    "for wedding guests",
    "for college students flying home",
    "for family parents with kids",
    "for conference speakers",
    "for minimalist packers",
  ];
  const bagFocus = ["carry-on suitcase", "one-bag backpack"];
  let count = 0;
  for (const tr of trips) {
    for (const tv of travelers) {
      for (const bf of bagFocus) {
        if (count >= 120) break;
        const kw = `best ${bf} for a ${tr} ${tv}`;
        const title = `Best ${bf.replace(/\b\w/g, (c) => c.toUpperCase())} for a ${tr} ${tv}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${bf}-for-${tr}-${tv}`,
          primaryKeyword: kw,
          searchIntentSummary: `Tailored ${bf} buying guide for a ${tr} ${tv}.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${bf} for ${tr}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Lifestyle travel photo of a ${bf} packed for a ${tr} ${tv}`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["us-22x14x9-vs-european-55x40x20-carry-on-size-conflicts", "us vs european carry on size limits", "US 22x14x9 vs. European 55x40x20 cm Carry-On Limits: Surviving Connections"],
    ["how-to-pack-7-days-of-winter-layers-in-one-carry-on", "pack 7 days winter clothes in carry on", "How to Pack 7 Days of Winter Layers Inside a 22x14x9 Carry-On"],
    ["8-kg-and-10-kg-international-carry-on-weight-limits-for-us-travelers", "8kg 10kg international carry on weight limit", "8 kg & 10 kg International Carry-On Weight Caps: What US Flyers Miss"],
    ["carry-on-plus-personal-item-combo-maximizing-total-liters", "carry on plus personal item total liters", "Carry-On + Personal Item Combo: Reaching 70+ Liters Without Checked Fees"],
    ["how-handle-drop-length-affects-ergonomics-for-tall-vs-petite-travelers", "luggage telescoping handle height tall travelers", "Telescoping Handle Drop Lengths: Best Height Ratios for Tall & Petite Flyers"],
    ["when-is-checking-a-bag-cheaper-than-paying-budget-airline-carry-on-fees", "checked bag vs carry on fee math", "When Is Paying for a Checked Bag Cheaper Than a Budget Airline Carry-On?"],
    ["packing-a-two-piece-suit-and-dress-shoes-in-a-22x14x9-roller", "pack suit and dress shoes in carry on", "How to Pack a Suit and Dress Shoes Inside a 22x14x9 Carry-On"],
    ["liquids-3-1-1-bag-placement-for-fast-tsa-screening-without-unpacking", "tsa 3-1-1 liquids bag placement carry on", "Where to Pack Your TSA 3-1-1 Liquids Bag for Fast Airport Security"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Trip-planning & sizing guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "40L one-bag carry-on pack",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 10. BUDGET PRICE TIER LUGGAGE (100 transactional + 6 informational)
// ============================================================================
{
  const cluster = "budget-price-tier-luggage";
  const tiers = ["under $40", "under $60", "under $80", "under $100", "under $150", "under $200", "under $300"];
  const itemsList = [
    "personal item backpack",
    "hardside carry-on spinner",
    "softside rollaboard",
    "underseat rolling bag",
    "carry-on weekender duffel",
  ];
  const focuses = [
    "with durable wheels",
    "for Spirit and Frontier",
    "for Delta and United",
  ];
  let count = 0;
  for (const t of tiers) {
    for (const it of itemsList) {
      for (const fc of focuses) {
        if (count >= 100) break;
        const kw = `best ${it} ${t} ${fc}`;
        const title = `Best ${it.replace(/\b\w/g, (c) => c.toUpperCase())} ${t} ${fc}`;
        addItem({
          type: "transactional",
          cluster,
          slug: `${it}-${t}-${fc}`,
          primaryKeyword: kw,
          searchIntentSummary: `Value-ranked comparison of ${it} options ${t} ${fc}.`,
          title,
          targetTransactionalSlug: null,
          amazonProductFocus: `${it} ${t}`,
          targetWords: "1200-1800",
          minWords: 1100,
          requiresImage: true,
          uniqueVisualBrief: `Realistic photo of a value ${it} ${t} ${fc} in a home packing room`,
        });
        count++;
      }
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["what-breaks-first-on-luggage-under-60-wheels-zippers-or-handles", "what breaks first on cheap luggage", "What Breaks First on Carry-Ons Under $60: Wheels, Zippers, or Handles?"],
    ["is-a-300-carry-on-worth-it-cost-per-flight-amortization-math", "is expensive carry on luggage worth it", "Is a $300 Carry-On Worth It? Cost-Per-Flight Math Across 20 Trips"],
    ["how-to-spot-fake-polycarbonate-claims-on-budget-amazon-suitcases", "how to spot real polycarbonate vs abs luggage", "How to Spot ABS-Coated Shells Sold as '100% Polycarbonate' Under $90"],
    ["replacement-wheel-kit-costs-fixing-a-budget-spinner-vs-buying-new", "cost to replace luggage spinner wheels", "Replacing Spinner Wheels vs. Buying a New Budget Carry-On: Cost Breakdown"],
    ["three-piece-luggage-sets-why-the-carry-on-often-exceeds-22-inches", "3 piece luggage set carry on size trap", "3-Piece Luggage Set Trap: Why the '20-Inch' Carry-On Often Fails Sizers"],
    ["tsa-lock-vs-non-tsa-zipper-locks-on-sub-100-carry-ons", "tsa lock on budget carry on worth it", "Do You Need a Built-In TSA Lock on a Carry-On Suitcase Under $100?"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Cost & durability guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "hardside carry-on under $80",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 11. PACKING & SIZING ACCESSORIES (90 transactional + 6 informational)
// ============================================================================
{
  const cluster = "packing-sizing-accessories";
  const gear = [
    "compression packing cubes",
    "digital luggage scale",
    "TSA-approved cable padlock",
    "clear TSA 3-1-1 toiletry bag",
    "hanging travel toiletry organizer",
    "luggage AirTag tracker holder",
    "foldable shoe bag",
    "padded tech cable organizer",
    "underseat compression garment folder",
    "heavy-duty luggage strap",
  ];
  const angles = [
    "for 22x14x9 carry-on suitcases",
    "for 18x14x8 personal item backpacks",
    "for lightweight one-bag packing",
    "for families sharing one overhead bag",
    "for business travel shirts and slacks",
    "for Frontier and Hawaiian weight checks",
    "for organized international connections",
    "for maximizing tight underseat depth",
    "for fast TSA security screening",
  ];
  let count = 0;
  for (const g of gear) {
    for (const a of angles) {
      if (count >= 90) break;
      const kw = `best ${g} ${a}`;
      const title = `Best ${g.replace(/\b\w/g, (c) => c.toUpperCase())} ${a}`;
      addItem({
        type: "transactional",
        cluster,
        slug: `${g}-${a}`,
        primaryKeyword: kw,
        searchIntentSummary: `Buyer guide for ${g} designed ${a}.`,
        title,
        targetTransactionalSlug: null,
        amazonProductFocus: `${g}`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: `Flat-lay travel photo of ${g} arranged neatly beside an open carry-on bag`,
      });
      count++;
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["compression-packing-cubes-vs-vacuum-bags-which-saves-carry-on-depth", "compression cubes vs vacuum bags carry on", "Compression Packing Cubes vs. Vacuum Bags: Which Actually Saves Bag Depth?"],
    ["how-accurate-are-hanging-digital-luggage-scales-vs-airport-scales", "digital luggage scale accuracy vs airport", "How Accurate Are Hanging Digital Luggage Scales Compared to Airport Scales?"],
    ["tsa-007-locks-explained-when-tsa-can-cut-a-padlock", "tsa 007 lock rules carry on", "TSA-007 Locks Explained: Do You Need One on a Carry-On vs. Gate-Checked Bag?"],
    ["quart-sized-3-1-1-bag-dimensions-what-counts-at-tsa", "tsa quart size bag exact dimensions", "Exact Quart-Size 3-1-1 Bag Dimensions: What TSA Officers Actually Measure"],
    ["airtag-vs-tile-inside-luggage-tracking-across-us-airports", "airtag vs tile luggage tracking", "AirTag vs. Tile Inside Luggage: Tracking Accuracy If Your Bag Is Gate-Checked"],
    ["rolling-vs-bundle-wrapping-clothes-for-9-inch-deep-carry-ons", "rolling vs folding clothes carry on depth", "Rolling vs. Bundle-Wrapping Clothes: Keeping Carry-On Depth Under 9 Inches"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `Packing geometry & accessory guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "compression packing cubes and digital luggage scale",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

// ============================================================================
// 12. SPECIALTY & NICHE CARRY-ONS (60 transactional + 6 informational)
// ============================================================================
{
  const cluster = "specialty-niche-carry-ons";
  const niches = [
    "tri-fold garment carry-on bag",
    "convertible garment duffel bag",
    "CPAP travel carry-on backpack",
    "underseat airline pet carrier",
    "padded DSLR camera carry-on backpack",
    "hard-shell drone and camera carry-on",
    "diaper bag personal item backpack",
    "insulin and medical cooler carry-on",
    "musical instrument overhead case",
    "foldable wheelchair-attachable carry-on",
  ];
  const modifiers = [
    "compliant with Delta and American",
    "sized for United and Alaska",
    "for 18x14x8 underseat cabins",
    "with waterproof exterior shell",
    "with quick-access padded dividers",
    "under 4 lbs empty weight",
  ];
  let count = 0;
  for (const n of niches) {
    for (const m of modifiers) {
      if (count >= 60) break;
      const kw = `best ${n} ${m}`;
      const title = `Best ${n.replace(/\b\w/g, (c) => c.toUpperCase())} ${m}`;
      addItem({
        type: "transactional",
        cluster,
        slug: `${n}-${m}`,
        primaryKeyword: kw,
        searchIntentSummary: `Specialized carry-on guide for ${n} ${m}.`,
        title,
        targetTransactionalSlug: null,
        amazonProductFocus: `${n}`,
        targetWords: "1200-1800",
        minWords: 1100,
        requiresImage: true,
        uniqueVisualBrief: `Editorial travel photo of a ${n} ${m} prepared for US airline boarding`,
      });
      count++;
    }
  }
  const targetSlug = items.find((i) => i.cluster === cluster && i.type === "transactional").slug;
  const infoTopics = [
    ["do-cpap-machines-and-medical-devices-count-toward-carry-on-limits", "do cpap machines count as carry on us airlines", "Do CPAP Machines & Medical Devices Count Toward US Airline Carry-On Limits?"],
    ["in-cabin-pet-carrier-underseat-dimensions-delta-united-american", "in cabin pet carrier dimensions delta united american", "In-Cabin Pet Carrier Underseat Dimensions: Delta, United & American Compared"],
    ["flying-with-a-wedding-dress-or-tuxedo-garment-bag-overhead-rules", "flying with wedding dress carry on rules", "Flying With a Wedding Dress or Suit: Garment Bag Carry-On Rules by Airline"],
    ["lithium-battery-camera-and-drone-carry-on-rules-faa-limits", "faa lithium battery camera drone carry on rules", "FAA Lithium Battery Rules for Camera & Drone Carry-On Bags (Watt-Hour Caps)"],
    ["do-diaper-bags-and-breast-pumps-count-as-a-personal-item", "diaper bag breast pump airline personal item rule", "Do Diaper Bags & Breast Pumps Count Toward Your Personal Item Allowance?"],
    ["musical-instruments-in-overhead-bins-dot-rule-explained", "dot musical instrument carry on overhead rule", "Flying With a Guitar or Violin: The US DOT Carry-On Overhead Bin Rule"],
  ];
  for (const [slug, kw, title] of infoTopics) {
    addItem({
      type: "informational",
      cluster,
      slug,
      primaryKeyword: kw,
      searchIntentSummary: `DOT & FAA specialty carry-on policy guide for "${kw}".`,
      title,
      targetTransactionalSlug: targetSlug,
      amazonProductFocus: "convertible garment duffel carry-on",
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
    });
  }
}

const jsonl = items.map((item) => JSON.stringify(item)).join("\n") + "\n";
fs.writeFileSync(OUT_PATH, jsonl);

const txCount = items.filter((i) => i.type === "transactional").length;
const infoCount = items.filter((i) => i.type === "informational").length;
console.log(`Generated ${OUT_PATH}: total=${items.length}, transactional=${txCount}, informational=${infoCount}`);
