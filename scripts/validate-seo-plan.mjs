#!/usr/bin/env node
/**
 * Validates data/seo-plan.json for:
 * - Exact counts: 1,500 transactional + 100 informational = 1,600 total
 * - 0 duplicate slugs, 0 duplicate primaryKeywords, 0 normalized token collisions
 * - Valid targetTransactionalSlug links
 * - Strict image & minWords rules
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const items = lines.map((l) => JSON.parse(l));

const EXPECTED_TX = 1500;
const EXPECTED_INFO = 100;

const tx = items.filter((i) => i.type === "transactional");
const info = items.filter((i) => i.type === "informational");

const errors = [];

if (tx.length !== EXPECTED_TX) {
  errors.push(`Expected ${EXPECTED_TX} transactional items, found ${tx.length}`);
}
if (info.length !== EXPECTED_INFO) {
  errors.push(`Expected ${EXPECTED_INFO} informational items, found ${info.length}`);
}

const slugs = new Set();
const keywords = new Set();
const normalizedKeywords = new Set();
const txSlugs = new Set(tx.map((i) => i.slug));

const STOP_WORDS = new Set(["the", "a", "an", "for", "and", "or", "with", "to", "in", "on", "of", "best", "top"]);

for (const item of items) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const norm = kw
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP_WORDS.has(w))
    .sort()
    .join(" ");
  if (normalizedKeywords.has(norm)) {
    errors.push(`Semantic token collision (${norm}) for keyword: ${kw}`);
  }
  normalizedKeywords.add(norm);

  if (item.type === "informational") {
    if (item.requiresImage !== false) {
      errors.push(`Informational item has requiresImage !== false: ${item.slug}`);
    }
    if (item.minWords < 850) {
      errors.push(`Informational item minWords < 850: ${item.slug}`);
    }
    if (!item.targetTransactionalSlug || !txSlugs.has(item.targetTransactionalSlug)) {
      errors.push(`Informational item missing valid targetTransactionalSlug: ${item.slug}`);
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true) {
      errors.push(`Transactional item has requiresImage !== true: ${item.slug}`);
    }
    if (item.minWords < 1100) {
      errors.push(`Transactional item minWords < 1100: ${item.slug}`);
    }
  }
}

if (errors.length > 0) {
  console.error("SEO Plan Validation FAILED:");
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `SEO Plan Validation PASSED: ${items.length} total (${tx.length} transactional, ${info.length} informational), 0 duplicates, 0 semantic collisions.`
);
