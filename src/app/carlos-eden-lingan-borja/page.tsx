import type { Metadata } from "next";
import Link from "next/link";
import { LAST_DATA_VERIFIED_LABEL, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Publisher of ${SITE_DOMAIN}`,
  description: `Official ownership statement for ${SITE_DOMAIN}. Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and editorial director behind our US airline carry-on and personal item fit tool.`,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Publisher of ${SITE_DOMAIN}`,
    description: `Ownership credentials, US airline baggage data mission, business track record, and direct contact for ${SITE_DOMAIN}.`,
  },
};

export default function OwnerPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Owner of ${SITE_DOMAIN}`,
    url: CANONICAL_URL,
    dateModified: "2026-12-23",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Owner & Editorial Director of ${SITE_DOMAIN}`,
      knowsAbout: [
        "US airline carry-on dimension compliance",
        "Personal item underseat luggage sizing",
        "Travel gear durability and weight analysis",
        "Independent digital publishing",
      ],
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 3: Full-Bleed Aviation Navy Masthead Banner */}
      <section className="bg-[#0f2744] text-white border-b-4 border-[#c85a2b]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#94a3b8] mb-5">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#fdf1eb] font-medium">
              Carlos Eden Lingan Borja
            </span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#fdf1eb]">
              Official Ownership &amp; E-E-A-T Dossier
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              CARLOS EDEN LINGAN BORJA — Publisher of {SITE_DOMAIN}
            </h1>
            <p className="text-base text-[#cbd5e1] leading-relaxed">
              <strong>{SITE_DOMAIN}</strong> is legally owned, operated, and
              editorially directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . This ownership record documents full editorial accountability in
              accordance with Google E-E-A-T principles, Google AdSense
              publisher policies, and the Amazon Associates Operating Agreement.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-10">
        {/* Fact Strip */}
        <section className="rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#0f2744]">
            Publisher Accountability Behind SuitcaseFitGuide.com
          </h2>
          <p className="text-sm sm:text-base text-[#4f5866] leading-relaxed">
            Every airline dimension chart, interactive exterior-measurement
            check, and hardside or softside suitcase comparison published on{" "}
            {SITE_NAME} is overseen directly by its founder. Airline baggage
            data is dated transparently (last verified{" "}
            <strong>{LAST_DATA_VERIFIED_LABEL}</strong>), and affiliate
            relationships never alter whether a bag passes or fails a carrier
            sizer check.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div className="rounded-xl bg-[#faf9f6] border border-[#e2dfd7] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4f5866]">
                Registered Owner
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#0f2744]">
                CARLOS EDEN LINGAN BORJA
              </p>
              <p className="text-xs text-[#4f5866] mt-0.5">
                Also known as Charlie Lingan
              </p>
            </div>
            <div className="rounded-xl bg-[#faf9f6] border border-[#e2dfd7] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4f5866]">
                Editorial Mandate
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#0f2744]">
                Founder &amp; Editorial Director
              </p>
              <p className="text-xs text-[#4f5866] mt-0.5">
                AdSense &amp; Amazon Associates Compliant
              </p>
            </div>
            <div className="rounded-xl bg-[#faf9f6] border border-[#e2dfd7] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4f5866]">
                Direct Inbox
              </p>
              <p className="mt-1 text-base font-semibold">
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-[#c85a2b] hover:underline"
                >
                  info@charlielingan.com
                </a>
              </p>
              <p className="text-xs text-[#4f5866] mt-0.5">
                Corrections, legal &amp; partnerships
              </p>
            </div>
          </div>
        </section>

        {/* Niche Purpose Band */}
        <section className="rounded-2xl border border-[#e2dfd7] bg-[#f1efe9] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#0f2744]">
            How SuitcaseFitGuide.com Prevents Surprise Gate-Check Fees
          </h2>
          <p className="text-sm sm:text-base text-[#14181f] leading-relaxed">
            Many luggage manufacturers advertise interior shell height while
            omitting protruding spinner wheels, side grab handles, and
            telescoping frame housings—turning a supposedly compliant 21-inch
            suitcase into a 23-inch bag that fails strict airport metal sizers.{" "}
            {SITE_DOMAIN} was built so travelers can enter true exterior
            dimensions (including wheels and handles) and immediately verify
            carry-on and personal item clearances across major US legacy and
            ultra-low-cost carriers before leaving home.
          </p>
          <p className="text-sm sm:text-base text-[#14181f] leading-relaxed">
            By exposing exact inch-by-inch overages across overhead bins and
            underseat spaces—and pairing that calculator with honest comparisons
            of hardside spinners, softside rollaboards, underseat backpacks, and
            convertible duffels—our guides help passengers avoid unexpected $65
            to $99 gate-check charges and buy luggage that fits their real
            routes.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-sm">
            <Link
              href="/amazon-affiliate-disclosure/"
              className="rounded-lg bg-white border border-[#e2dfd7] px-4 py-2 font-semibold text-[#0f2744] hover:border-[#0f2744] transition"
            >
              Amazon Affiliate Disclosure
            </Link>
            <Link
              href="/legal-notice/"
              className="rounded-lg bg-white border border-[#e2dfd7] px-4 py-2 font-semibold text-[#0f2744] hover:border-[#0f2744] transition"
            >
              Legal Notice
            </Link>
          </div>
        </section>

        {/* Bottom Split: Business Trajectory + External Reference & Contact */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-2xl border border-[#e2dfd7] bg-white p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#0f2744]">
              Commercial Ventures Led by the SuitcaseFitGuide.com Founder
            </h2>
            <p className="text-sm sm:text-base text-[#4f5866] leading-relaxed">
              Charlie Lingan brings practical business-building rigor to every
              sizing tool and buyer guide on {SITE_DOMAIN}. As a digital
              entrepreneur and operator of established consumer brands, his
              trajectory includes founding and scaling commercial organizations
              grounded in measurable product quality:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#e2dfd7] bg-[#faf9f6] p-4 space-y-1.5">
                <p className="font-display text-base font-bold text-[#0f2744]">
                  You Minox
                </p>
                <p className="text-xs leading-relaxed text-[#4f5866]">
                  Digital-first consumer brand built around transparent product
                  specifications and direct customer trust.
                </p>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-[#faf9f6] p-4 space-y-1.5">
                <p className="font-display text-base font-bold text-[#0f2744]">
                  Venzzio
                </p>
                <p className="text-xs leading-relaxed text-[#4f5866]">
                  Commercial retail venture emphasizing disciplined sourcing,
                  merchandising standards, and reliable fulfillment.
                </p>
              </div>
              <div className="rounded-xl border border-[#e2dfd7] bg-[#faf9f6] p-4 space-y-1.5">
                <p className="font-display text-base font-bold text-[#0f2744]">
                  Proflimsa
                </p>
                <p className="text-xs leading-relaxed text-[#4f5866]">
                  Established operational company rooted in technical product
                  consistency, logistics accuracy, and B2B reliability.
                </p>
              </div>
            </div>
          </section>

          <div className="lg:col-span-5 space-y-6">
            <section className="rounded-2xl border border-[#e2dfd7] bg-[#fdf1eb] p-6 space-y-3">
              <h2 className="font-display text-xl font-bold text-[#0f2744]">
                Official Founder Directory for SuitcaseFitGuide.com Readers
              </h2>
              <p className="text-sm text-[#14181f] leading-relaxed">
                Travelers, journalists, and commercial partners who want to
                verify Charlie Lingan&apos;s wider publishing portfolio and
                background across independent consumer tools can visit{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#c85a2b] underline underline-offset-2 hover:text-[#0f2744] transition"
                >
                  charlielingan.com
                </a>{" "}
                for his central personal profile.
              </p>
            </section>

            <section className="rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm space-y-3">
              <h2 className="font-display text-xl font-bold text-[#0f2744]">
                Direct Editorial Desk for Airline Policy &amp; Sizing Inquiries
              </h2>
              <p className="text-sm text-[#4f5866] leading-relaxed">
                Noticed an updated US carrier sizer dimension, a manufacturer
                spec revision, or want to reach the publisher of {SITE_DOMAIN}{" "}
                regarding editorial corrections or partnerships? Email us
                directly at:
              </p>
              <p className="pt-1">
                <a
                  href="mailto:info@charlielingan.com"
                  className="inline-flex items-center rounded-lg bg-[#0f2744] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#091a30] transition"
                >
                  info@charlielingan.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
