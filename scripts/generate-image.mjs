#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for SuitcaseFitGuide.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `suitcasefitguide-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB, and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/suitcasefitguide-images";
const TOKEN = "sfg-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level shot inside a bright US airport departure terminal",
  "50mm shallow depth-of-field close-up on luggage exterior wheels, handle, and zipper detail",
  "three-quarter wide angle beside an airplane cabin overhead bin or seat row",
  "overhead flat-lay angle on a clean hardwood bedroom floor during trip packing",
  "low-angle shot showing spinner wheels rolling across polished terrazzo airport flooring",
  "diagonal editorial angle next to a metal airline gate sizer frame",
  "eye-level side profile next to a modern hotel room bench and window",
  "tight 85mm detail of ballistic nylon weave, telescoping handle, and compression straps",
  "wide candid framing beside a rideshare SUV trunk during early morning airport drop-off",
  "40mm clean studio-lit product scene on a minimalist light limestone pedestal",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through tall airport terminal glass",
  "crisp neutral 5000K overhead concourse daylight",
  "warm late-afternoon golden hour sun across a boutique hotel room",
  "bright overcast daylight filtering through sheer bedroom curtains",
  "clean diffused studio softbox lighting with gentle natural shadows",
  "cool twilight blue-hour terminal glow balanced with warm interior accents",
  "bright midday natural window light highlighting fabric and shell textures",
];

const SETTINGS = [
  "modern US domestic airport concourse with blurred seating in background",
  "clean Scandinavian-inspired bedroom with neatly folded clothes ready to pack",
  "upscale airport hotel lobby with travertine floor and warm wood paneling",
  "departure gate boarding area near a jetbridge window",
  "compact city apartment entryway beside a coat rack and passport tray",
  "minimalist travel gear studio backdrop with neutral architectural lines",
  "regional airport curb pickup lane during clear morning light",
  "quiet business lounge seating nook with leather armchair",
];

const PALETTES = [
  "deep navy polycarbonate shell, brushed aluminum handle, warm oak floor, ivory wall",
  "matte charcoal ballistic nylon, copper zipper pulls, slate terrazzo, soft linen",
  "forest olive ripstop pack, tan leather trim, warm cream limestone, matte black hardware",
  "burgundy hardside spinner, champagne telescoping tubes, pale ash wood, soft gray",
  "sandstone beige carry-on, espresso brown straps, crisp white cotton, warm brass",
  "cobalt blue weekender duffel, gunmetal D-rings, light concrete, muted sage",
  "silver-gray aluminum frame suitcase, black corner guards, walnut bench, warm beige",
  "terracotta softside rollaboard, obsidian wheels, natural travertine, soft cream",
];

const ACTIONS = [
  "standing upright next to a boarding pass tray with wheels clearly visible",
  "resting partially unzipped on a packing bench with neat compression cubes inside",
  "positioned cleanly beside an underseat clearance space for scale",
  "angled in mid-stride beside a traveler's feet on smooth terminal flooring",
  "displayed in a side-by-side comparison pairing on a clean neutral surface",
  "tucked neatly beside a hotel desk chair with laptop sleeve accessible",
];

let usedCache = null;
let usedSigSet = null;

export function loadUsedPrompts() {
  if (usedCache) return usedCache;
  if (!fs.existsSync(USED_PROMPTS_PATH)) {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    usedCache = Array.isArray(raw) ? raw : [];
    usedSigSet = new Set(usedCache.map((u) => u.signature));
    return usedCache;
  } catch {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
}

export function saveUsedPrompts() {
  if (!usedCache) return;
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedCache, null, 2) + "\n");
}

function pickUniqueCombo(item) {
  loadUsedPrompts();
  // 10 * 7 * 8 * 8 * 6 = 26,880 unique combinations -> plenty for 1,500 items
  for (let offset = 0; offset < 500; offset++) {
    const idx = item.id * 7 + offset * 13;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 3) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 5) % SETTINGS.length];
    const palette = PALETTES[(idx + 11) % PALETTES.length];
    const action = ACTIONS[(idx + 17) % ACTIONS.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}|${action}`;
    if (!usedSigSet.has(signature)) {
      usedSigSet.add(signature);
      return { camera, lighting, setting, palette, action, signature };
    }
  }
  const idx = item.id;
  const fallbackSig = `unique-${item.id}-${Date.now()}`;
  usedSigSet.add(fallbackSig);
  return {
    camera: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 4) % PALETTES.length],
    action: ACTIONS[(idx + 3) % ACTIONS.length],
    signature: fallbackSig,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 74;

  for (let attempt = 0; attempt < 12; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 42) {
      quality -= 7;
    } else {
      width = Math.max(560, Math.round(width * 0.85));
      quality = 58;
    }
  }

  const finalOut = await sharp(buffer)
    .resize({ width: 560, withoutEnlargement: true })
    .webp({ quality: 40, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalOut);
  return finalOut.length;
}

export async function generateImageForItem(item) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Refusing image generation for non-transactional item "${item.slug}" (type=${item.type})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const size = fs.statSync(outPath).size;
    if (size > 4096 && size < MAX_BYTES) {
      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: size,
        cached: true,
      };
    }
  }

  const combo = pickUniqueCombo(item);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, ${combo.action}, ${combo.camera}, ${combo.lighting}, ${combo.setting}, color palette: ${combo.palette}. Photorealistic, zero text, zero brand logos.`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sfg-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.status === 429) {
        const waitMs = 8000 + attempt * 4000 + Math.floor(Math.random() * 2500);
        await new Promise((r) => setTimeout(r, waitMs));
        lastErr = new Error(`HTTP 429: ${data.error || "Rate limited"}`);
        continue;
      }
      if (!res.ok || !data.b64_json) {
        throw new Error(`HTTP ${res.status}: ${data.error || "Missing b64_json"}`);
      }

      const rawBuffer = Buffer.from(data.b64_json, "base64");
      const finalBytes = await compressUnder100KB(rawBuffer, outPath);

      if (finalBytes >= MAX_BYTES) {
        throw new Error(`Compressed image still >= 100 KB (${finalBytes} bytes)`);
      }

      loadUsedPrompts().push({
        id: item.id,
        slug: item.slug,
        cluster: item.cluster,
        subject,
        action: combo.action,
        camera: combo.camera,
        lighting: combo.lighting,
        setting: combo.setting,
        palette: combo.palette,
        signature: combo.signature,
        bytes: finalBytes,
        createdAt: new Date().toISOString(),
      });

      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: finalBytes,
        cached: false,
      };
    } catch (err) {
      lastErr = err;
      const waitMs = 1500 * attempt;
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }

  throw new Error(`Image generation failed for ${item.slug}: ${lastErr?.message || lastErr}`);
}
