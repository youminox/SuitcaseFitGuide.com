import type { Metadata } from "next";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#0f2744]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#4f5866]">Last updated: December 9, 2026</p>

      <div className="prose prose-slate mt-6 max-w-none text-sm leading-relaxed">
        <p>
          <strong>{SITE_DOMAIN}</strong> is owned and operated by{" "}
          <strong>CARLOS EDEN LINGAN BORJA</strong>, domiciled in Lima, Peru (contact:{" "}
          <a href="mailto:info@charlielingan.com">info@charlielingan.com</a>). This Privacy Policy
          explains how we collect, use, and protect information when you visit {SITE_DOMAIN}.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          When you use our interactive US Airline Suitcase Fit Checker, dimension inputs are
          processed locally in your browser. If you use our online AI Fit Advisor chat widget,
          your chat messages and an anonymous session identifier are stored in our Supabase backend
          to provide real-time assistance and improve accuracy.
        </p>
        <h2>2. Cookies, Analytics &amp; Google AdSense</h2>
        <p>
          We may use essential cookies and third-party advertising partners such as Google AdSense
          to serve relevant ads. Google uses cookies to serve ads based on prior visits to this
          website or other websites. You may opt out of personalized advertising by visiting Google
          Ads Settings.
        </p>
        <h2>3. Affiliate Links</h2>
        <p>
          {SITE_DOMAIN} participates in the Amazon Services LLC Associates Program. Clicking an
          Amazon link may place a standard referral cookie to credit qualifying purchases.
        </p>
        <h2>4. Contact &amp; Data Requests</h2>
        <p>
          For privacy questions or data deletion requests, email{" "}
          <a href="mailto:info@charlielingan.com">info@charlielingan.com</a>.
        </p>
      </div>
    </div>
  );
}
