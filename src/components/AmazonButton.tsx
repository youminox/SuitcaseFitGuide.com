"use client";

import { useEffect, useState } from "react";
import { buildAmazonUrl, detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ asinUS, asinES, queryUS, queryES }, region);
  const storeBadge = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#c85a2b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b04b20] ${className}`}
    >
      <span>{label}</span>
      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide uppercase">
        {storeBadge}
      </span>
    </a>
  );
}
