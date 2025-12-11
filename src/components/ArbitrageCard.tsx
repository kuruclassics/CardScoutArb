"use client";

import Link from "next/link";
import { Bookmark, ArrowRight, TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { ArbitrageAnalysis } from "@/types";
import {
  formatCurrency,
  formatPercentage,
  getVerdictLabel,
} from "@/lib/arbitrage/calculator";

interface ArbitrageCardProps {
  analysis: ArbitrageAnalysis;
  onAddToWatchlist?: () => void;
  showWatchlistButton?: boolean;
}

export default function ArbitrageCard({
  analysis,
  onAddToWatchlist,
  showWatchlistButton = true,
}: ArbitrageCardProps) {
  const { card, rawPrice, expectedValue, netROI, roiPercentage, verdict, gradedPrices } =
    analysis;

  // Get the best PSA 10 price for display
  const psa10Price = gradedPrices.find(
    (p) => p.company === "PSA" && p.grade === "10"
  )?.price;

  const verdictStyles = {
    strong_buy: "bg-green-100 text-green-800 border-green-200",
    marginal: "bg-yellow-100 text-yellow-800 border-yellow-200",
    pass: "bg-red-100 text-red-800 border-red-200",
  };

  const roiBarWidth = Math.min(Math.max(roiPercentage, 0), 200) / 2; // Cap at 100% width

  const TrendIcon =
    verdict === "strong_buy"
      ? TrendingUp
      : verdict === "pass"
      ? TrendingDown
      : Minus;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {card.year} {card.set}
            </h3>
            <p className="text-lg font-medium text-gray-800">{card.player}</p>
            <p className="text-sm text-gray-500">
              #{card.cardNumber}
              {card.variant && ` - ${card.variant}`}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium border ${verdictStyles[verdict]}`}
          >
            {getVerdictLabel(verdict)}
          </span>
        </div>

        {/* Price Comparison */}
        <div className="flex items-center gap-3 mb-4 bg-gray-50 rounded-lg p-3">
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Raw</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrency(rawPrice)}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wide">PSA 10</p>
            <p className="text-lg font-semibold text-primary-600">
              {psa10Price ? formatCurrency(psa10Price) : "N/A"}
            </p>
          </div>
        </div>

        {/* ROI Stats */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Expected Value</span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(expectedValue)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Net ROI</span>
            <span
              className={`font-semibold flex items-center gap-1 ${
                netROI >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              <TrendIcon className="w-4 h-4" />
              {formatCurrency(netROI)} ({formatPercentage(roiPercentage)})
            </span>
          </div>

          {/* ROI Bar */}
          <div className="roi-bar">
            <div
              className={`roi-bar-fill ${
                verdict === "strong_buy"
                  ? "strong"
                  : verdict === "marginal"
                  ? "marginal"
                  : "pass"
              }`}
              style={{ width: `${roiBarWidth}%` }}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex border-t border-gray-100">
        <Link
          href={`/card/${card.id}`}
          className="flex-1 py-3 text-center text-sm font-medium text-primary-600 hover:bg-primary-50 transition-colors"
        >
          View Details
        </Link>
        {showWatchlistButton && (
          <button
            onClick={onAddToWatchlist}
            className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 border-l border-gray-100 transition-colors"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden sm:inline">Save</span>
          </button>
        )}
      </div>
    </div>
  );
}
