import Link from "next/link";
import AmazonButton from "./AmazonButton";
import AmazonProductCard from "./AmazonProductCard";
import type { ArticleData } from "@/lib/articles";
import { getClusterGear } from "@/lib/amazon";
import { CLUSTER_MAP, SITE_DOMAIN, SITE_URL } from "@/lib/site";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleData[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const clusterName = clusterMeta?.name || article.cluster;
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const clusterGear = getClusterGear(article.cluster);

  const isTransactional = article.type === "transactional";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "en-US",
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: SITE_URL,
    },
    ...(isTransactional && article.imagePath
      ? { image: [`${SITE_URL}${article.imagePath}`] }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const faqJsonLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.summary,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      {itemListJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      ) : null}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#4f5866]">
        <Link href="/" className="hover:text-[#0f2744] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${article.cluster}/`} className="hover:text-[#0f2744] hover:underline">
          {clusterName}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#14181f]">{article.title}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[#e2dfd7] pb-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-full bg-[#0f2744] px-3 py-1 font-semibold text-white">
            {isTransactional ? "Buying Guide & Comparison" : "Airline Policy & Sizing Guide"}
          </span>
          <span className="rounded-full bg-[#f1efe9] px-3 py-1 font-medium text-[#4f5866]">
            Specs Verified: {article.lastVerifiedDate}
          </span>
          <span className="text-[#4f5866]">{article.wordCount.toLocaleString("en-US")} words</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#0f2744] sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-3 text-base text-[#4f5866]">{article.metaDescription}</p>
      </header>

      {/* Direct Answer Box (Featured Snippet / AI Overview optimized) */}
      <div className="mt-6 rounded-2xl border-l-4 border-[#c85a2b] bg-white p-5 shadow-sm">
        <p className="text-xs font-bold tracking-wider text-[#c85a2b] uppercase">Quick Answer</p>
        <p className="mt-1.5 text-base leading-relaxed text-[#14181f]">{article.directAnswer}</p>
      </div>

      {/* Transactional ONLY: Realistic <100 KB WebP Hero Image */}
      {isTransactional && article.imagePath ? (
        <figure className="mt-7 overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
          <img
            src={article.imagePath}
            alt={article.imageAlt || article.title}
            width={960}
            height={640}
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-[#e2dfd7] bg-[#faf9f6] px-4 py-2 text-xs text-[#4f5866]">
            {article.imageAlt || article.title}
          </figcaption>
        </figure>
      ) : null}

      {/* Comparison / Technical Data Table */}
      {article.comparisonTable && article.comparisonTable.rows.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-[#0f2744]">
            {isTransactional
              ? "Side-by-Side Exterior Dimension & Spec Comparison"
              : "US Airline Dimension & Limit Reference Table"}
          </h2>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-[#e2dfd7] bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#f1efe9] text-[#0f2744]">
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx} className="border-b border-[#e2dfd7] last:border-b-0">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 text-[#14181f]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* Transactional Product Cards */}
      {isTransactional && article.products && article.products.length > 0 ? (
        <section className="mt-9 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#0f2744]">
            Detailed Carry-On &amp; Bag Reviews
          </h2>
          {article.products.map((prod, idx) => (
            <div
              key={prod.name}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#fdf1eb] px-3 py-1 text-xs font-bold text-[#c85a2b]">
                  #{idx + 1} · {prod.badge}
                </span>
                <span className="text-sm font-semibold text-[#0f2744]">{prod.priceRange}</span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-[#14181f]">{prod.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#4f5866]">
                Exterior Dimensions: <strong>{prod.exteriorDimensions}</strong> · Empty Weight:{" "}
                <strong>{prod.weight}</strong> · Best For: <strong>{prod.bestFor}</strong>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#14181f]">{prod.summary}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-emerald-50/70 p-3.5">
                  <p className="text-xs font-bold text-emerald-900 uppercase">Pros</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-emerald-950">
                    {prod.pros.map((p, i) => (
                      <li key={i}>+ {p}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50/70 p-3.5">
                  <p className="text-xs font-bold text-rose-900 uppercase">Cons</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-rose-950">
                    {prod.cons.map((c, i) => (
                      <li key={i}>− {c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4">
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  asinUS={prod.asinUS}
                  asinES={prod.asinES}
                  label={`Check ${prod.name} on Amazon`}
                />
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {/* Main Editorial Sections */}
      <div className="prose prose-slate mt-9 max-w-none">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0f2744]">{sec.heading}</h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="mt-3 leading-relaxed text-[#14181f]">
                {p}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#14181f]">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {article.buyersGuide ? (
          <section className="mb-8 rounded-2xl border border-[#e2dfd7] bg-[#f1efe9] p-6">
            <h2 className="mt-0 font-display text-2xl font-bold text-[#0f2744]">
              {article.buyersGuide.heading}
            </h2>
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx} className="mt-3 leading-relaxed text-[#14181f]">
                {p}
              </p>
            ))}
          </section>
        ) : null}
      </div>

      {/* Contextual Amazon Product Card (Present on 100% of informational & transactional pages) */}
      <div className="mt-8">
        <AmazonProductCard product={clusterGear} />
      </div>

      {/* Interactive Tool Callout */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0f2744] p-5 text-white sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold">
            Unsure if your current bag passes gate sizers?
          </p>
          <p className="text-xs text-[#cbd5e1]">
            Enter your exterior height, width, and depth (with wheels &amp; handles) in our Fit
            Checker.
          </p>
        </div>
        <Link
          href="/#fit-checker"
          className="rounded-xl bg-[#c85a2b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b04b20]"
        >
          Open Suitcase Fit Checker →
        </Link>
      </div>

      {/* FAQs */}
      {article.faqs.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#0f2744]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
                <h3 className="font-display text-base font-bold text-[#14181f]">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4f5866]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Internal Silo Links (Informational -> Target Transactional + Cluster Siblings) */}
      {relatedArticles.length > 0 ? (
        <section className="mt-10 border-t border-[#e2dfd7] pt-8">
          <h2 className="font-display text-xl font-bold text-[#0f2744]">
            Related {clusterName} Guides
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.cluster}/${rel.slug}/`}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-4 transition hover:border-[#0f2744]"
              >
                <span className="text-[11px] font-bold text-[#c85a2b] uppercase">
                  {rel.type === "transactional" ? "Recommended Buying Guide" : "Sizing Guide"}
                </span>
                <p className="mt-1 font-display text-base font-bold text-[#14181f]">{rel.title}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
