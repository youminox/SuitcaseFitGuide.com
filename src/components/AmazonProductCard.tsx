import AmazonButton from "./AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  compact?: boolean;
}

export default function AmazonProductCard({ product, compact = false }: AmazonProductCardProps) {
  return (
    <aside className="rounded-2xl border border-[#e2dfd7] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#fdf1eb] px-2.5 py-1 text-xs font-semibold text-[#c85a2b]">
          {product.badge}
        </span>
        {product.priceRange ? (
          <span className="text-xs font-semibold text-[#4f5866]">Est. {product.priceRange}</span>
        ) : null}
      </div>

      <h3 className="mt-3 font-display text-lg font-bold text-[#14181f]">{product.title}</h3>
      <p className="mt-1 text-sm text-[#4f5866]">{product.subtitle}</p>

      {!compact && product.features.length > 0 ? (
        <ul className="mt-3 space-y-1.5 text-sm text-[#14181f]">
          {product.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1 text-xs font-bold text-[#0f2744]">✓</span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
          className="w-full sm:w-auto"
        />
        <span className="text-[11px] text-[#4f5866]">
          Affiliate link — supports SuitcaseFitGuide.com at no extra cost
        </span>
      </div>
    </aside>
  );
}
