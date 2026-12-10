#!/usr/bin/env node
/**
 * Final Audit for SuitcaseFitGuide.com:
 * - Verifies 1,500 transactional + 100 informational = 1,600 completed items
 * - Verifies word counts: >= 1100 transactional, >= 850 informational
 * - Verifies transactional .webp images exist and are strictly < 100 KB
 * - Verifies informational articles have NO images
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const MAX_BYTES = 100 * 1024;

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));

let txDone = 0;
let infoDone = 0;
let errors = [];
let minTxWords = Infinity;
let minInfoWords = Infinity;
let maxImageBytes = 0;

for (const item of plan) {
  if (item.status !== "completed") {
    errors.push(`Not completed: ${item.slug} (${item.status})`);
    continue;
  }

  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing article JSON: ${item.slug}`);
    continue;
  }
  const art = JSON.parse(fs.readFileSync(artPath, "utf8"));

  if (item.type === "transactional") {
    txDone++;
    minTxWords = Math.min(minTxWords, art.wordCount);
    if (art.wordCount < 1100) errors.push(`Transactional < 1100 words: ${item.slug} (${art.wordCount})`);
    const imgPath = path.join(ROOT, "public", "images", "articles", `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing transactional image: ${imgPath}`);
    } else {
      const sz = fs.statSync(imgPath).size;
      maxImageBytes = Math.max(maxImageBytes, sz);
      if (sz >= MAX_BYTES || sz < 4096) {
        errors.push(`Invalid image size (${sz} bytes): ${imgPath}`);
      }
    }
  } else {
    infoDone++;
    minInfoWords = Math.min(minInfoWords, art.wordCount);
    if (art.wordCount < 850) errors.push(`Informational < 850 words: ${item.slug} (${art.wordCount})`);
    if (art.imagePath !== null) errors.push(`Informational has imagePath !== null: ${item.slug}`);
    const unexpectedImg = path.join(ROOT, "public", "images", "articles", `${item.slug}.webp`);
    if (fs.existsSync(unexpectedImg)) {
      errors.push(`Unexpected image for informational item: ${unexpectedImg}`);
    }
  }
}

console.log(
  `Audit Summary: txDone=${txDone}/1500, infoDone=${infoDone}/100, minTxWords=${minTxWords}, minInfoWords=${minInfoWords}, maxImageBytes=${maxImageBytes}`
);

if (errors.length > 0 || txDone !== 1500 || infoDone !== 100) {
  console.error(`Audit FAILED with ${errors.length} errors:`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log("FINAL AUDIT PASSED 100%!");
