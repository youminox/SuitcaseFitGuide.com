import Link from "next/link";
import { CLUSTERS, LAST_DATA_VERIFIED_LABEL, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2dfd7] bg-[#0f2744] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🧳</span>
              <span className="font-display text-lg font-bold">{SITE_DOMAIN}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
              Independent US airline carry-on and personal item dimension verification tool. All
              limits include exterior wheels and handles.
            </p>
            <p className="mt-3 text-xs font-medium text-[#94a3b8]">
              Airline data last verified: {LAST_DATA_VERIFIED_LABEL}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[#94a3b8] uppercase">
              Luggage Fit Hubs
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {CLUSTERS.map((c) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}/`}
                  className="text-[#e2e8f0] transition hover:text-white hover:underline"
                >
                  {c.shortName}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#94a3b8] uppercase">
              Legal &amp; Disclosures
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#e2e8f0]">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white hover:underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/amazon-affiliate-disclosure/"
                  className="hover:text-white hover:underline"
                >
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white hover:underline">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-[#94a3b8] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="text-[#e2e8f0] hover:text-white underline underline-offset-2 font-medium"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
