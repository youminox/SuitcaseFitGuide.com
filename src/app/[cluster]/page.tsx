import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getArticlesByCluster } from "@/lib/articles";
import { getClusterGear } from "@/lib/amazon";
import { CLUSTER_MAP, CLUSTERS, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  return {
    title: meta.name,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${cluster}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const articles = getArticlesByCluster(cluster);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");
  const clusterGear = getClusterGear(cluster);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: meta.name, item: `${SITE_URL}/${cluster}/` },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-[#4f5866]">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-[#14181f]">{meta.name}</span>
      </nav>

      <header className="rounded-3xl bg-[#0f2744] p-7 text-white sm:p-10">
        <span className="text-3xl">{meta.icon}</span>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{meta.name}</h1>
        <p className="mt-3 max-w-3xl text-base text-[#cbd5e1]">{meta.description}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
          <span className="rounded-full bg-white/15 px-3 py-1">
            {transactional.length} Buying Guides &amp; Comparisons
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1">
            {informational.length} Sizing &amp; Policy Guides
          </span>
        </div>
      </header>

      <div className="mt-8">
        <AmazonProductCard product={clusterGear} />
      </div>

      {informational.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#0f2744]">
            Airline Rules &amp; Sizing Guides
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="rounded-2xl border border-[#e2dfd7] bg-white p-5 transition hover:border-[#0f2744]"
              >
                <p className="text-[11px] font-semibold text-[#c85a2b] uppercase">
                  Sizing Guide · Verified {art.lastVerifiedDate}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#14181f]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#4f5866]">{art.directAnswer}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-[#0f2744]">
          Carry-On &amp; Bag Buying Guides ({transactional.length})
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.cluster}/${art.slug}/`}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white transition hover:border-[#0f2744] hover:shadow-sm"
            >
              {art.imagePath ? (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#f1efe9]">
                  <img
                    src={art.imagePath}
                    alt={art.imageAlt || art.title}
                    width={960}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="p-5">
                <p className="text-[11px] font-semibold text-[#4f5866]">
                  Verified {art.lastVerifiedDate} · {art.wordCount.toLocaleString("en-US")} words
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#14181f]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#4f5866]">{art.metaDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
