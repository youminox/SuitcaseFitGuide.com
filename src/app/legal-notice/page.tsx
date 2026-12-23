import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f2744]">Legal Notice</h1>
      <p className="mt-2 text-xs text-[#4f5866]">Last updated: December 9, 2026</p>

      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <ul>
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner &amp; Operator:</strong> CARLOS EDEN LINGAN BORJA
          </li>
          <li>
            <strong>Domicile:</strong> Lima, Peru
          </li>
          <li>
            <strong>Contact Email:</strong>{" "}
            <a href="mailto:info@charlielingan.com">info@charlielingan.com</a>
          </li>
        </ul>
        <p>
          All airline trademarks, logos, and baggage policy names referenced on {SITE_DOMAIN}{" "}
          belong to their respective airlines and are cited strictly for factual, informational
          comparison.
        </p>
      </div>
    </div>
  );
}
