"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  Share2,
  TrendingUp,
  TrendingDown,
  Minus,
  Loader2,
} from "lucide-react";
import Header from "@/components/Header";
import GradeProbabilityChart from "@/components/GradeProbabilityChart";
import PriceComparison from "@/components/PriceComparison";
import GradingCostSelector from "@/components/GradingCostSelector";
import { getArbitrageAnalysis, getCardById } from "@/lib/api/cards";
import {
  formatCurrency,
  formatPercentage,
  getVerdictLabel,
} from "@/lib/arbitrage/calculator";
import type { ArbitrageAnalysis, GradingCompany } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CardDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [analysis, setAnalysis] = useState<ArbitrageAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [gradingCompany, setGradingCompany] = useState<GradingCompany>("PSA");
  const [gradingTier, setGradingTier] = useState<"economy" | "regular" | "express">(
    "economy"
  );

  useEffect(() => {
    async function loadCard() {
      setIsLoading(true);
      try {
        const result = await getArbitrageAnalysis(id, gradingCompany, gradingTier);
        setAnalysis(result);
      } catch (error) {
        console.error("Error loading card:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadCard();
  }, [id, gradingCompany, gradingTier]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        </main>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-20">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Card not found
            </h2>
            <p className="text-gray-500 mb-4">
              The card you&apos;re looking for doesn&apos;t exist.
            </p>
            <button
              onClick={() => router.push("/")}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to search
            </button>
          </div>
        </main>
      </div>
    );
  }

  const { card, rawPrice, gradedPrices, populationData, expectedValue, netROI, roiPercentage, verdict } =
    analysis;

  const verdictStyles = {
    strong_buy: "bg-green-100 text-green-800 border-green-300",
    marginal: "bg-yellow-100 text-yellow-800 border-yellow-300",
    pass: "bg-red-100 text-red-800 border-red-300",
  };

  const TrendIcon =
    verdict === "strong_buy"
      ? TrendingUp
      : verdict === "pass"
      ? TrendingDown
      : Minus;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Card Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  {card.year} {card.set}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {card.player}
                </h1>
                <p className="text-gray-600">
                  #{card.cardNumber}
                  {card.variant && ` - ${card.variant}`}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border ${verdictStyles[verdict]}`}
                >
                  {getVerdictLabel(verdict)}
                </span>
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Bookmark className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* ROI Summary */}
          <div className="border-t border-gray-100 bg-gray-50 p-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Raw Price</p>
                <p className="text-xl font-bold text-gray-900">
                  {formatCurrency(rawPrice)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Expected Value</p>
                <p className="text-xl font-bold text-primary-600">
                  {formatCurrency(expectedValue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Net ROI</p>
                <p
                  className={`text-xl font-bold flex items-center gap-1 ${
                    netROI >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <TrendIcon className="w-5 h-5" />
                  {formatCurrency(netROI)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">ROI %</p>
                <p
                  className={`text-xl font-bold ${
                    roiPercentage >= 30
                      ? "text-green-600"
                      : roiPercentage >= 15
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {formatPercentage(roiPercentage)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Grading Options */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <GradingCostSelector
                company={gradingCompany}
                tier={gradingTier}
                onCompanyChange={setGradingCompany}
                onTierChange={setGradingTier}
              />
            </div>

            {/* Grade Probability */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <GradeProbabilityChart populationData={populationData} />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Price Comparison */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <PriceComparison
                rawPrice={rawPrice}
                gradedPrices={gradedPrices}
                selectedCompany={gradingCompany}
              />
            </div>

            {/* ROI Breakdown by Grade */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Profit by Grade Scenario
              </h3>
              <div className="space-y-3">
                {gradedPrices
                  .filter((p) => p.company === gradingCompany)
                  .map((price) => {
                    const profit = price.price - rawPrice - analysis.gradingCost;
                    const profitPct =
                      ((profit) / (rawPrice + analysis.gradingCost)) * 100;
                    return (
                      <div
                        key={`${price.company}-${price.grade}`}
                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                      >
                        <span className="font-medium text-gray-700">
                          {price.company} {price.grade}
                        </span>
                        <div className="text-right">
                          <span
                            className={`font-semibold ${
                              profit >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {formatCurrency(profit)}
                          </span>
                          <span className="text-sm text-gray-500 ml-2">
                            ({formatPercentage(profitPct)})
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> Grade probability estimates are based on
            historical population data and may not reflect your specific card&apos;s
            condition. Actual grades may vary. Always inspect your cards carefully
            before submitting for grading.
          </p>
        </div>
      </main>
    </div>
  );
}
