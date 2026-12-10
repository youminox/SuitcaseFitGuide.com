"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

const NAV_LINKS = [
  { href: "/#fit-checker", label: "Fit Checker" },
  { href: "/#airline-limits", label: "Airline Limits" },
  { href: "/us-legacy-airline-carry-on/", label: "Legacy Carry-Ons" },
  { href: "/us-budget-airline-bags/", label: "Budget Airlines" },
  { href: "/underseat-personal-item-backpacks/", label: "Underseat Packs" },
  { href: "/luggage-head-to-head-comparisons/", label: "Comparisons" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2dfd7] bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f2744] text-lg text-white shadow-sm">
            🧳
          </span>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[#0f2744]">
              {SITE_DOMAIN}
            </span>
            <p className="hidden text-[11px] font-medium text-[#4f5866] sm:block">
              US Airline Carry-On &amp; Personal Item Sizer
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#14181f] transition hover:text-[#c85a2b]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat("Does a 22x14x9 carry-on fit Delta & United?")}
            className="hidden rounded-xl border border-[#0f2744]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f2744] transition hover:border-[#0f2744] sm:inline-flex"
          >
            Ask Fit Advisor
          </button>
          <Link
            href="/#fit-checker"
            className="rounded-xl bg-[#0f2744] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#091a30] sm:text-sm"
          >
            Check Your Bag
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2dfd7] bg-white text-[#14181f] lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[#e2dfd7] bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#14181f] hover:bg-[#f1efe9]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
