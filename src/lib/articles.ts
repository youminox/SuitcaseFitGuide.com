import fs from "node:fs";
import path from "node:path";

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TransactionalProduct {
  name: string;
  badge: string;
  priceRange: string;
  exteriorDimensions: string;
  weight: string;
  bestFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

export interface ArticleData {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  metaDescription: string;
  targetTransactionalSlug?: string | null;
  amazonProductFocus: string;
  wordCount: number;
  lastVerifiedDate: string;
  publishedAt: string;
  updatedAt: string;
  imagePath: string | null;
  imageAlt: string | null;
  directAnswer: string;
  comparisonTable: {
    headers: string[];
    rows: string[][];
  };
  products?: TransactionalProduct[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getAllArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticles(): ArticleData[] {
  const slugs = getAllArticleSlugs();
  const list: ArticleData[] = [];
  for (const slug of slugs) {
    const a = getArticleBySlug(slug);
    if (a) list.push(a);
  }
  return list.sort((a, b) => a.id - b.id);
}

export function getArticlesByCluster(cluster: string): ArticleData[] {
  return getAllArticles().filter((a) => a.cluster === cluster);
}

export function getFeaturedTransactionalWithImages(limit = 6): ArticleData[] {
  const all = getAllArticles();
  return all.filter((a) => a.type === "transactional" && Boolean(a.imagePath)).slice(0, limit);
}

export function getLatestInformational(limit = 6): ArticleData[] {
  const all = getAllArticles();
  return all.filter((a) => a.type === "informational").slice(0, limit);
}
