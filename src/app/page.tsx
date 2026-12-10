import Link from "next/link";
import SuitcaseFitChecker from "@/components/SuitcaseFitChecker";
import AmazonProductCard from "@/components/AmazonProductCard";
import { US_AIRLINES, AIRLINES_LAST_VERIFIED } from "@/data/airlines";
import { getFeaturedTransactionalWithImages, getLatestInformational } from "@/lib/articles";
import { CLUSTER_GEAR_DEFAULTS } from "@/lib/amazon";
import { CLUSTERS, LAST_DATA_VERIFIED_LABEL, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalWithImages(6);
  const latestInformational = getLatestInformational(6);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_DOMAIN} US Airline Suitcase Fit Checker`,
    url: SITE_URL,
    applicationCategory: "TravelApplication",
    operatingSystem: "Any",
    description:
      "Check your suitcase, backpack, or duffel exterior dimensions (including wheels and handles) against 13 major US airline carry-on and personal item limits.",
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      {/* Hero Section */}
      <section className="border-b border-[#e2dfd7] bg-gradient-to-b from-[#0f2744] to-[#17365d] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#ffd7c4]">
              Verified {LAST_DATA_VERIFIED_LABEL} · Includes Wheels &amp; Handles
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Will Your Suitcase Fit the Airline Sizer? Check Every Dimension in Seconds.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              Enter your bag&apos;s true exterior height, width, and depth—including spinner wheels
              and top handles—and compare them against published carry-on and personal item limits
              across 13 US airlines. See exactly which dimension is over the limit and by how much.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="font-display text-2xl font-bold" data-counter="13">
                13
              </p>
              <p className="text-xs text-[#cbd5e1]">US Airlines Tracked</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="font-display text-2xl font-bold" data-counter="1600" data-suffix="+">
                1,600+
              </p>
              <p className="text-xs text-[#cbd5e1]">Fit &amp; Luggage Guides</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="font-display text-2xl font-bold">22×14×9</p>
              <p className="text-xs text-[#cbd5e1]">Legacy Carry-On Standard</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="font-display text-2xl font-bold">18×14×8</p>
              <p className="text-xs text-[#cbd5e1]">Strict Personal Item</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Fit Checker */}
      <div className="mx-auto -mt-6 max-w-7xl px-4 sm:px-6">
        <SuitcaseFitChecker />
      </div>

      {/* Featured Transactional Buying Guides WITH Photos */}
      {featuredTransactional.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#c85a2b] uppercase">
                Sizer-Tested Reviews
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0f2744] sm:text-3xl">
                Top Airline-Compliant Suitcases, Backpacks &amp; Duffels
              </h2>
            </div>
            <Link
              href="/us-legacy-airline-carry-on/"
              className="text-sm font-semibold text-[#c85a2b] hover:underline"
            >
              Browse All Carry-On Reviews →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#0f2744] hover:shadow-md"
              >
                {art.imagePath ? (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f1efe9]">
                    <img
                      src={art.imagePath}
                      alt={art.imageAlt || art.title}
                      width={960}
                      height={640}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#c85a2b]">
                      <span className="uppercase">{art.cluster.replace(/-/g, " ")}</span>
                      <span className="text-[#4f5866]">Verified {art.lastVerifiedDate}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#14181f] group-hover:text-[#0f2744]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#4f5866]">{art.metaDescription}</p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#0f2744]">
                    Read Comparison &amp; Specs →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Dated US Airline Limits Reference Table */}
      <section id="airline-limits" className="border-y border-[#e2dfd7] bg-white py-14" data-reveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#c85a2b] uppercase">
                Verified {AIRLINES_LAST_VERIFIED}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0f2744] sm:text-3xl">
                US Airline Carry-On &amp; Personal Item Dimension Chart
              </h2>
              <p className="mt-1 text-sm text-[#4f5866]">
                All dimensions below include exterior wheels, side handles, and telescoping handle
                housings.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#e2dfd7]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2dfd7] bg-[#f1efe9] text-[#0f2744]">
                  <th className="px-4 py-3 font-semibold">Airline</th>
                  <th className="px-4 py-3 font-semibold">Carry-On Limit (in)</th>
                  <th className="px-4 py-3 font-semibold">Personal Item (in)</th>
                  <th className="px-4 py-3 font-semibold">Weight Cap</th>
                  <th className="px-4 py-3 font-semibold">Gate Strictness</th>
                  <th className="px-4 py-3 font-semibold">Last Verified</th>
                </tr>
              </thead>
              <tbody>
                {US_AIRLINES.map((a) => (
                  <tr key={a.id} className="border-b border-[#e2dfd7] last:border-b-0">
                    <td className="px-4 py-3 font-semibold text-[#14181f]">{a.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#0f2744]">
                      {a.carryOn.heightIn} × {a.carryOn.widthIn} × {a.carryOn.depthIn} in
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#c85a2b]">
                      {a.personalItem.heightIn} × {a.personalItem.widthIn} × {a.personalItem.depthIn} in
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4f5866]">
                      {a.carryOn.maxWeightLbs ? `${a.carryOn.maxWeightLbs} lbs` : "No domestic cap"}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#14181f]">{a.strictness}</td>
                    <td className="px-4 py-3 text-xs text-[#4f5866]">{a.lastVerifiedDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 12 Semantic Cluster Hubs */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6" data-reveal>
        <span className="text-xs font-bold tracking-wider text-[#c85a2b] uppercase">
          12 Luggage Silos
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-[#0f2744] sm:text-3xl">
          Explore by Airline, Bag Style &amp; Travel Need
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="rounded-2xl border border-[#e2dfd7] bg-white p-5 transition hover:border-[#0f2744] hover:shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{c.icon}</span>
                <h3 className="font-display text-lg font-bold text-[#0f2744]">{c.name}</h3>
              </div>
              <p className="mt-2 text-sm text-[#4f5866]">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Informational Guides (No Images, Fast Typography) */}
      {latestInformational.length > 0 ? (
        <section className="border-t border-[#e2dfd7] bg-[#f1efe9] py-14" data-reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <span className="text-xs font-bold tracking-wider text-[#c85a2b] uppercase">
              Policy &amp; Sizing Explainers
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0f2744] sm:text-3xl">
              Airline Measurement Rules &amp; Sizing Math
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {latestInformational.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.cluster}/${art.slug}/`}
                  className="rounded-2xl border border-[#e2dfd7] bg-white p-5 transition hover:border-[#0f2744]"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#4f5866]">
                    <span className="uppercase text-[#c85a2b]">
                      {art.cluster.replace(/-/g, " ")}
                    </span>
                    <span>Verified {art.lastVerifiedDate}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#14181f]">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#4f5866]">{art.directAnswer}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Contextual Amazon Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["us-legacy-airline-carry-on"]} />
          <AmazonProductCard product={CLUSTER_GEAR_DEFAULTS["us-budget-airline-bags"]} />
        </div>
      </section>
    </div>
  );
}
