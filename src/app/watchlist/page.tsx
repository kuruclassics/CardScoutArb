"use client";

import { useState, useEffect } from "react";
import { Bookmark, Trash2, Download, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import ArbitrageCard from "@/components/ArbitrageCard";
import { getArbitrageAnalysis } from "@/lib/api/cards";
import { formatCurrency, formatPercentage } from "@/lib/arbitrage/calculator";
import type { ArbitrageAnalysis } from "@/types";

// Mock watchlist storage (in production, this would use Supabase)
const MOCK_WATCHLIST_IDS = ["1", "3", "5", "8"];

export default function WatchlistPage() {
  const [watchlistItems, setWatchlistItems] = useState<ArbitrageAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadWatchlist() {
      setIsLoading(true);
      try {
        const analyses: ArbitrageAnalysis[] = [];
        for (const id of MOCK_WATCHLIST_IDS) {
          const analysis = await getArbitrageAnalysis(id);
          if (analysis) {
            analyses.push(analysis);
          }
        }
        setWatchlistItems(analyses);
      } catch (error) {
        console.error("Error loading watchlist:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadWatchlist();
  }, []);

  const handleRemoveFromWatchlist = (cardId: string) => {
    setWatchlistItems((items) => items.filter((item) => item.card.id !== cardId));
  };

  const handleExportCSV = () => {
    const headers = [
      "Player",
      "Year",
      "Set",
      "Card #",
      "Raw Price",
      "Expected Value",
      "Net ROI",
      "ROI %",
      "Verdict",
    ];

    const rows = watchlistItems.map((item) => [
      item.card.player,
      item.card.year,
      item.card.set,
      item.card.cardNumber,
      item.rawPrice,
      item.expectedValue.toFixed(2),
      item.netROI.toFixed(2),
      item.roiPercentage.toFixed(1),
      item.verdict,
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cardscout-watchlist.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Calculate totals
  const totalRawValue = watchlistItems.reduce((sum, item) => sum + item.rawPrice, 0);
  const totalExpectedValue = watchlistItems.reduce(
    (sum, item) => sum + item.expectedValue,
    0
  );
  const totalPotentialROI = watchlistItems.reduce((sum, item) => sum + item.netROI, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Watchlist</h1>
            <p className="text-gray-600">Track and manage your saved cards</p>
          </div>

          {watchlistItems.length > 0 && (
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          )}
        </div>

        {/* Summary Stats */}
        {watchlistItems.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Portfolio Summary
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Cards</p>
                <p className="text-2xl font-bold text-gray-900">
                  {watchlistItems.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Raw Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(totalRawValue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Expected Value</p>
                <p className="text-2xl font-bold text-primary-600">
                  {formatCurrency(totalExpectedValue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Potential ROI</p>
                <p
                  className={`text-2xl font-bold ${
                    totalPotentialROI >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {formatCurrency(totalPotentialROI)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Watchlist Items */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        ) : watchlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {watchlistItems.map((analysis) => (
              <div key={analysis.card.id} className="relative group">
                <ArbitrageCard
                  analysis={analysis}
                  showWatchlistButton={false}
                />
                <button
                  onClick={() => handleRemoveFromWatchlist(analysis.card.id)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-lg shadow-sm border border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200"
                  title="Remove from watchlist"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <Bookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Your watchlist is empty
            </h2>
            <p className="text-gray-500 mb-4">
              Start adding cards to track their arbitrage potential
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Search for cards
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
