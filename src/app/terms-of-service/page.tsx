import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f2744]">Terms of Service</h1>
      <p className="mt-2 text-xs text-[#4f5866]">Last updated: December 9, 2026</p>

      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, operated by{" "}
          <strong>CARLOS EDEN LINGAN BORJA</strong> (Lima, Peru;{" "}
          <a href="mailto:info@charlielingan.com">info@charlielingan.com</a>), you agree to these
          Terms of Service.
        </p>
        <h2>1. Informational &amp; Sizing Reference</h2>
        <p>
          All carry-on and personal item dimensions published on {SITE_DOMAIN} are researched from
          official US airline baggage policies and dated with a verification timestamp. Airlines may
          update baggage rules or enforce aircraft-specific bin restrictions without notice; always
          confirm final requirements with your operating carrier before departure.
        </p>
        <h2>2. Intellectual Property</h2>
        <p>
          All editorial guides, dimension tables, software tools, and layout elements on{" "}
          {SITE_DOMAIN} are the property of CARLOS EDEN LINGAN BORJA and may not be republished or
          scraped for commercial redistribution without written permission.
        </p>
        <h2>3. Limitation of Liability</h2>
        <p>
          {SITE_DOMAIN} is not liable for gate-check fees, baggage charges, or travel disruptions
          resulting from airline policy changes or packing overexpansion.
        </p>
      </div>
    </div>
  );
}
