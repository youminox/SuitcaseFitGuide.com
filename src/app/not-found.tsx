import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-bold text-[#c85a2b] uppercase">404 — Page Not Found</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#0f2744]">
        We couldn&apos;t find that luggage guide
      </h1>
      <p className="mt-3 text-sm text-[#4f5866]">
        Return to the SuitcaseFitGuide.com US Airline Dimension Fit Checker or browse our 12 luggage
        hubs.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex rounded-xl bg-[#0f2744] px-5 py-3 text-sm font-semibold text-white hover:bg-[#091a30]"
        >
          Back to Fit Checker
        </Link>
      </div>
    </div>
  );
}
