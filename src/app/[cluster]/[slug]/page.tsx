import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = true;

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};

  const canonical = `${SITE_URL}/${cluster}/${slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription,
      url: canonical,
      ...(article.type === "transactional" && article.imagePath
        ? { images: [{ url: `${SITE_URL}${article.imagePath}`, width: 960, height: 640 }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) {
    notFound();
  }

  const related = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  if (article.targetTransactionalSlug) {
    const target = getArticleBySlug(article.targetTransactionalSlug);
    if (target && !related.some((r) => r.slug === target.slug)) {
      related.unshift(target);
    }
  }

  return <ArticleLayout article={article} relatedArticles={related.slice(0, 4)} />;
}
