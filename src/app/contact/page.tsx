import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f2744]">Contact {SITE_DOMAIN}</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#4f5866]">
        Spot an airline baggage policy change, updated gate sizer dimension, or product spec
        correction? Let us know so we can re-verify and update the dated guide.
      </p>

      <div className="mt-6 rounded-2xl border border-[#e2dfd7] bg-white p-6 shadow-sm">
        <h2 className="font-display text-lg font-bold text-[#0f2744]">Direct Contact Details</h2>
        <ul className="mt-3 space-y-2 text-sm text-[#14181f]">
          <li>
            <strong>Publisher:</strong> CARLOS EDEN LINGAN BORJA
          </li>
          <li>
            <strong>Location:</strong> Lima, Peru
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:info@charlielingan.com"
              className="font-semibold text-[#c85a2b] hover:underline"
            >
              info@charlielingan.com
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
