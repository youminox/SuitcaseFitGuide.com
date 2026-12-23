import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  alternates: { canonical: `${SITE_URL}/amazon-affiliate-disclosure/` },
};

export default function AmazonAffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f2744]">
        Amazon Affiliate Disclosure
      </h1>
      <p className="mt-2 text-xs text-[#4f5866]">Last updated: December 9, 2026</p>

      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          <strong>{SITE_DOMAIN}</strong>, operated by <strong>CARLOS EDEN LINGAN BORJA</strong> (Lima,
          Peru; <a href="mailto:info@charlielingan.com">info@charlielingan.com</a>), is a
          participant in the Amazon Services LLC Associates Program and the Amazon EU Associates
          Programme, affiliate advertising programs designed to provide a means for sites to earn
          advertising fees by advertising and linking to Amazon.com (<code>suitcasefitguide-20</code>
          ) and Amazon.es (<code>suitcasefitguide-21</code>).
        </p>
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>{" "}
          Using our affiliate links does not increase the price you pay on Amazon, and our product
          dimension evaluations remain independent of affiliate compensation.
        </p>
      </div>
    </div>
  );
}
