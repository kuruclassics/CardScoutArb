"use client";

import type { GradingCompany } from "@/types";
import { GRADING_COSTS, formatCurrency } from "@/lib/arbitrage/calculator";

interface GradingCostSelectorProps {
  company: GradingCompany;
  tier: "economy" | "regular" | "express";
  onCompanyChange: (company: GradingCompany) => void;
  onTierChange: (tier: "economy" | "regular" | "express") => void;
}

export default function GradingCostSelector({
  company,
  tier,
  onCompanyChange,
  onTierChange,
}: GradingCostSelectorProps) {
  const companies: GradingCompany[] = ["PSA", "BGS", "SGC"];
  const tiers: ("economy" | "regular" | "express")[] = ["economy", "regular", "express"];

  const currentCost = GRADING_COSTS[company][tier];

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900">Grading Options</h3>

      {/* Company Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Grading Company
        </label>
        <div className="flex gap-2">
          {companies.map((c) => (
            <button
              key={c}
              onClick={() => onCompanyChange(c)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                company === c
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Tier Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Tier
        </label>
        <div className="grid grid-cols-3 gap-2">
          {tiers.map((t) => {
            const tierData = GRADING_COSTS[company][t];
            return (
              <button
                key={t}
                onClick={() => onTierChange(t)}
                className={`py-3 px-3 rounded-lg border-2 transition-colors ${
                  tier === t
                    ? "border-primary-600 bg-primary-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <span className="block font-medium text-gray-900 capitalize">
                  {t}
                </span>
                <span className="block text-lg font-bold text-primary-600">
                  {formatCurrency(tierData.cost)}
                </span>
                <span className="block text-xs text-gray-500">
                  {tierData.turnaround}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Selection Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Selected Grading Cost</span>
          <div className="text-right">
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(currentCost.cost)}
            </span>
            <span className="block text-sm text-gray-500">
              {currentCost.turnaround}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
