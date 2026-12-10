"use client";

import { useMemo, useState } from "react";
import { US_AIRLINES, AIRLINES_LAST_VERIFIED, type AirlinePolicy, type DimensionLimit } from "@/data/airlines";
import AmazonButton from "./AmazonButton";

type UnitMode = "in" | "cm";
type CheckMode = "carryOn" | "personalItem";

interface DimensionDelta {
  label: "Height" | "Width" | "Depth";
  actualIn: number;
  limitIn: number;
  overIn: number;
}

interface FitResult {
  airline: AirlinePolicy;
  limit: DimensionLimit;
  passes: boolean;
  overages: DimensionDelta[];
  weightOverLbs: number;
  linearActualIn: number;
  linearLimitIn: number | null;
}

const CM_PER_INCH = 2.54;

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function formatDelta(overIn: number, unit: UnitMode): string {
  if (unit === "cm") {
    return `+${(overIn * CM_PER_INCH).toFixed(1)} cm`;
  }
  return `+${overIn.toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")} in`;
}

function formatLimitDims(limit: DimensionLimit, unit: UnitMode): string {
  if (unit === "cm") {
    return `${Math.round(limit.heightIn * CM_PER_INCH)} × ${Math.round(
      limit.widthIn * CM_PER_INCH
    )} × ${Math.round(limit.depthIn * CM_PER_INCH)} cm`;
  }
  return `${limit.heightIn} × ${limit.widthIn} × ${limit.depthIn} in`;
}

export default function SuitcaseFitChecker() {
  const [unit, setUnit] = useState<UnitMode>("in");
  const [mode, setMode] = useState<CheckMode>("carryOn");
  const [heightInput, setHeightInput] = useState<string>("22");
  const [widthInput, setWidthInput] = useState<string>("14");
  const [depthInput, setDepthInput] = useState<string>("9.5");
  const [weightInput, setWeightInput] = useState<string>("18");
  const [tierFilter, setTierFilter] = useState<"all" | "legacy" | "hybrid" | "ulcc">("all");

  const parsed = useMemo(() => {
    const hRaw = Math.max(0, Number.parseFloat(heightInput) || 0);
    const wRaw = Math.max(0, Number.parseFloat(widthInput) || 0);
    const dRaw = Math.max(0, Number.parseFloat(depthInput) || 0);
    const wtRaw = Math.max(0, Number.parseFloat(weightInput) || 0);

    const hIn = unit === "cm" ? hRaw / CM_PER_INCH : hRaw;
    const wIn = unit === "cm" ? wRaw / CM_PER_INCH : wRaw;
    const dIn = unit === "cm" ? dRaw / CM_PER_INCH : dRaw;
    const wtLbs = unit === "cm" ? wtRaw * 2.20462 : wtRaw;

    // Sort user dimensions descending so rotated bags still match H x W x D fairly
    const sorted = [hIn, wIn, dIn].sort((a, b) => b - a);
    return {
      hIn: sorted[0],
      wIn: sorted[1],
      dIn: sorted[2],
      wtLbs,
      linearIn: round2(hIn + wIn + dIn),
    };
  }, [heightInput, widthInput, depthInput, weightInput, unit]);

  const results: FitResult[] = useMemo(() => {
    return US_AIRLINES.filter((a) => tierFilter === "all" || a.tier === tierFilter).map((airline) => {
      const limit = mode === "carryOn" ? airline.carryOn : airline.personalItem;
      const limitSorted = [limit.heightIn, limit.widthIn, limit.depthIn].sort((a, b) => b - a);

      const dims: DimensionDelta[] = [
        {
          label: "Height",
          actualIn: parsed.hIn,
          limitIn: limitSorted[0],
          overIn: round2(parsed.hIn - limitSorted[0]),
        },
        {
          label: "Width",
          actualIn: parsed.wIn,
          limitIn: limitSorted[1],
          overIn: round2(parsed.wIn - limitSorted[1]),
        },
        {
          label: "Depth",
          actualIn: parsed.dIn,
          limitIn: limitSorted[2],
          overIn: round2(parsed.dIn - limitSorted[2]),
        },
      ];

      const overages = dims.filter((d) => d.overIn > 0.01);
      const weightOverLbs =
        limit.maxWeightLbs && parsed.wtLbs > limit.maxWeightLbs
          ? round2(parsed.wtLbs - limit.maxWeightLbs)
          : 0;

      const linearFail =
        typeof limit.linearIn === "number" && parsed.linearIn > limit.linearIn + 0.05;

      const passes = overages.length === 0 && weightOverLbs === 0 && !linearFail;

      return {
        airline,
        limit,
        passes,
        overages,
        weightOverLbs,
        linearActualIn: parsed.linearIn,
        linearLimitIn: limit.linearIn ?? null,
      };
    });
  }, [parsed, mode, tierFilter]);

  const passCount = results.filter((r) => r.passes).length;
  const failCount = results.length - passCount;

  function applyPreset(preset: "legacy" | "oversized" | "spiritPersonal" | "unitedPersonal") {
    setUnit("in");
    if (preset === "legacy") {
      setMode("carryOn");
      setHeightInput("22");
      setWidthInput("14");
      setDepthInput("9");
      setWeightInput("18");
    } else if (preset === "oversized") {
      setMode("carryOn");
      setHeightInput("23");
      setWidthInput("15");
      setDepthInput("10");
      setWeightInput("24");
    } else if (preset === "spiritPersonal") {
      setMode("personalItem");
      setHeightInput("18");
      setWidthInput("14");
      setDepthInput("8");
      setWeightInput("12");
    } else {
      setMode("personalItem");
      setHeightInput("17");
      setWidthInput("10");
      setDepthInput("9");
      setWeightInput("11");
    }
  }

  return (
    <section
      id="fit-checker"
      className="rounded-3xl border border-[#e2dfd7] bg-white p-5 shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2dfd7] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1eb] px-3 py-1 text-xs font-semibold text-[#c85a2b]">
            Exterior Dimensions (Including Wheels &amp; Handles)
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0f2744] sm:text-3xl">
            US Airline Suitcase Fit Checker
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#e2dfd7] bg-[#faf9f6] p-1">
            <button
              type="button"
              onClick={() => setMode("carryOn")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                mode === "carryOn"
                  ? "bg-[#0f2744] text-white"
                  : "text-[#4f5866] hover:text-[#14181f]"
              }`}
            >
              Carry-On (Overhead)
            </button>
            <button
              type="button"
              onClick={() => setMode("personalItem")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                mode === "personalItem"
                  ? "bg-[#0f2744] text-white"
                  : "text-[#4f5866] hover:text-[#14181f]"
              }`}
            >
              Personal Item (Underseat)
            </button>
          </div>

          <div className="inline-flex rounded-xl border border-[#e2dfd7] bg-[#faf9f6] p-1">
            <button
              type="button"
              onClick={() => setUnit("in")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                unit === "in" ? "bg-[#c85a2b] text-white" : "text-[#4f5866]"
              }`}
            >
              Inches / lbs
            </button>
            <button
              type="button"
              onClick={() => setUnit("cm")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                unit === "cm" ? "bg-[#c85a2b] text-white" : "text-[#4f5866]"
              }`}
            >
              cm / kg
            </button>
          </div>
        </div>
      </div>

      {/* Inputs + Quick Presets */}
      <div className="mt-5 grid gap-4 sm:grid-cols-4">
        <label className="block">
          <span className="text-xs font-semibold text-[#4f5866] uppercase">
            Height ({unit}) *incl. wheels
          </span>
          <input
            type="number"
            step="0.25"
            min="0"
            value={heightInput}
            onChange={(e) => setHeightInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#e2dfd7] bg-[#faf9f6] px-3.5 py-2.5 text-base font-semibold text-[#14181f] outline-none focus:border-[#0f2744]"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#4f5866] uppercase">
            Width ({unit}) *incl. side handles
          </span>
          <input
            type="number"
            step="0.25"
            min="0"
            value={widthInput}
            onChange={(e) => setWidthInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#e2dfd7] bg-[#faf9f6] px-3.5 py-2.5 text-base font-semibold text-[#14181f] outline-none focus:border-[#0f2744]"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#4f5866] uppercase">
            Depth ({unit}) *expanded
          </span>
          <input
            type="number"
            step="0.25"
            min="0"
            value={depthInput}
            onChange={(e) => setDepthInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#e2dfd7] bg-[#faf9f6] px-3.5 py-2.5 text-base font-semibold text-[#14181f] outline-none focus:border-[#0f2744]"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#4f5866] uppercase">
            Weight ({unit === "cm" ? "kg" : "lbs"}) optional
          </span>
          <input
            type="number"
            step="0.5"
            min="0"
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#e2dfd7] bg-[#faf9f6] px-3.5 py-2.5 text-base font-semibold text-[#14181f] outline-none focus:border-[#0f2744]"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-[#4f5866]">Quick test presets:</span>
          <button
            type="button"
            onClick={() => applyPreset("legacy")}
            className="rounded-full border border-[#e2dfd7] bg-[#faf9f6] px-2.5 py-1 font-medium text-[#0f2744] hover:border-[#0f2744]"
          >
            22 × 14 × 9 Standard
          </button>
          <button
            type="button"
            onClick={() => applyPreset("oversized")}
            className="rounded-full border border-[#e2dfd7] bg-[#faf9f6] px-2.5 py-1 font-medium text-[#0f2744] hover:border-[#0f2744]"
          >
            23 × 15 × 10 Oversized
          </button>
          <button
            type="button"
            onClick={() => applyPreset("spiritPersonal")}
            className="rounded-full border border-[#e2dfd7] bg-[#faf9f6] px-2.5 py-1 font-medium text-[#0f2744] hover:border-[#0f2744]"
          >
            18 × 14 × 8 Spirit/Frontier
          </button>
          <button
            type="button"
            onClick={() => applyPreset("unitedPersonal")}
            className="rounded-full border border-[#e2dfd7] bg-[#faf9f6] px-2.5 py-1 font-medium text-[#0f2744] hover:border-[#0f2744]"
          >
            17 × 10 × 9 United Personal
          </button>
        </div>

        <span className="font-medium text-[#4f5866]">
          Linear total: <strong className="text-[#14181f]">{parsed.linearIn} in</strong> (
          {(parsed.linearIn * CM_PER_INCH).toFixed(1)} cm)
        </span>
      </div>

      {/* Summary Banner */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e2dfd7] bg-[#f1efe9] p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-xl bg-emerald-700 px-3.5 py-2 text-white">
            <span className="text-xl font-bold">{passCount}</span>
            <span className="ml-1.5 text-xs font-medium uppercase">Airlines Pass</span>
          </div>
          <div className="rounded-xl bg-[#c85a2b] px-3.5 py-2 text-white">
            <span className="text-xl font-bold">{failCount}</span>
            <span className="ml-1.5 text-xs font-medium uppercase">Exceed Limit</span>
          </div>
          <div className="text-xs text-[#4f5866]">
            <p className="font-semibold text-[#14181f]">
              Checked against {results.length} US carriers ({mode === "carryOn" ? "Carry-On" : "Personal Item"})
            </p>
            <p>Policy data last verified: {AIRLINES_LAST_VERIFIED}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "legacy", "hybrid", "ulcc"] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition ${
                tierFilter === tier
                  ? "bg-[#0f2744] text-white"
                  : "border border-[#e2dfd7] bg-white text-[#4f5866]"
              }`}
            >
              {tier === "all" ? "All 13" : tier === "ulcc" ? "Budget (ULCC)" : tier}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((res) => (
          <div
            key={res.airline.id}
            className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
              res.passes
                ? "border-emerald-200 bg-emerald-50/40"
                : "border-rose-200 bg-rose-50/50"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#14181f]">
                    {res.airline.name}
                  </h3>
                  <p className="text-xs text-[#4f5866]">
                    Limit: <strong>{formatLimitDims(res.limit, unit)}</strong>
                    {res.limit.maxWeightLbs ? ` · Max ${res.limit.maxWeightLbs} lbs` : ""}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                    res.passes
                      ? "bg-emerald-700 text-white"
                      : "bg-rose-700 text-white"
                  }`}
                >
                  {res.passes ? "PASS" : "OVER LIMIT"}
                </span>
              </div>

              {res.passes ? (
                <p className="mt-2.5 text-xs font-medium text-emerald-800">
                  Fits within {res.airline.shortName}{" "}
                  {mode === "carryOn" ? "overhead carry-on" : "underseat personal item"} limits.
                </p>
              ) : (
                <div className="mt-2.5 space-y-1">
                  {res.overages.map((ov) => (
                    <p key={ov.label} className="text-xs font-semibold text-rose-800">
                      • {ov.label} exceeds limit by{" "}
                      <span className="underline">{formatDelta(ov.overIn, unit)}</span>
                    </p>
                  ))}
                  {res.weightOverLbs > 0 ? (
                    <p className="text-xs font-semibold text-rose-800">
                      • Weight exceeds {res.limit.maxWeightLbs} lb cap by +{res.weightOverLbs} lbs
                    </p>
                  ) : null}
                  {res.linearLimitIn && res.linearActualIn > res.linearLimitIn + 0.05 ? (
                    <p className="text-xs font-semibold text-rose-800">
                      • Linear inches ({res.linearActualIn} in) exceed {res.linearLimitIn} in cap
                    </p>
                  ) : null}
                </div>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2 text-[11px] text-[#4f5866]">
              <span>Strictness: {res.airline.strictness}</span>
              <span>Verified {res.airline.lastVerifiedDate}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Contextual Amazon Recommendation */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e2dfd7] bg-[#faf9f6] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-[#0f2744]">
            {failCount > 0
              ? `Your current bag exceeds ${failCount} airline limit${failCount > 1 ? "s" : ""}. Need a guaranteed sizer-compliant replacement?`
              : "Want a backup lightweight bag verified for strict US gate sizers?"}
          </p>
          <p className="text-xs text-[#4f5866]">
            {mode === "carryOn"
              ? "Compare 22 × 14 × 9 in carry-on spinners and rollaboards measured with wheels & handles."
              : "Compare 18 × 14 × 8 in and 17 × 13 × 8 in underseat backpacks built for Spirit, Frontier & United."}
          </p>
        </div>
        <AmazonButton
          queryUS={
            mode === "carryOn"
              ? "22x14x9 airline approved carry on luggage spinner"
              : "18x14x8 personal item underseat travel backpack"
          }
          queryES={
            mode === "carryOn"
              ? "maleta cabina 55x35x23 ligera homologada"
              : "mochila viaje cabina 45x35x20 bajo asiento"
          }
          label={
            mode === "carryOn"
              ? "Shop Compliant Carry-Ons on Amazon"
              : "Shop Compliant Underseat Bags on Amazon"
          }
        />
      </div>
    </section>
  );
}
