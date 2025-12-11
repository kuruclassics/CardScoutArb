"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import ArbitrageCard from "@/components/ArbitrageCard";
import { getOpportunities } from "@/lib/api/cards";
import type { ArbitrageAnalysis, SearchFilters } from "@/types";

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<ArbitrageAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({});

  useEffect(() => {
    async function loadOpportunities() {
      setIsLoading(true);
      try {
        const results = await getOpportunities(filters);
        setOpportunities(results);
      } catch (error) {
        console.error("Error loading opportunities:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadOpportunities();
  }, [filters]);

  const handleAddToWatchlist = (cardId: string) => {
    console.log("Add to watchlist:", cardId);
    alert("Watchlist feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Arbitrage Opportunities
          </h1>
          <p className="text-gray-600">
            Cards with the best ROI potential for grading
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <FilterBar filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Results Count */}
        {!isLoading && (
          <p className="text-sm text-gray-500 mb-4">
            {opportunities.length} opportunities found
          </p>
        )}

        {/* Results Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        ) : opportunities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {opportunities.map((analysis) => (
              <ArbitrageCard
                key={analysis.card.id}
                analysis={analysis}
                onAddToWatchlist={() => handleAddToWatchlist(analysis.card.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500 mb-2">No opportunities found</p>
            <p className="text-sm text-gray-400">
              Try adjusting your filters to see more results
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
