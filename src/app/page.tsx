"use client";

import { useState, useCallback, useEffect } from "react";
import { TrendingUp, Search as SearchIcon, Zap, DollarSign } from "lucide-react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ArbitrageCard from "@/components/ArbitrageCard";
import CertLookup from "@/components/CertLookup";
import { getOpportunities, searchCards, getArbitrageAnalysis } from "@/lib/api/cards";
import type { ArbitrageAnalysis, Card } from "@/types";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<ArbitrageAnalysis[]>([]);
  const [featuredOpportunities, setFeaturedOpportunities] = useState<ArbitrageAnalysis[]>(
    []
  );

  // Load featured opportunities on mount
  useEffect(() => {
    async function loadFeatured() {
      const opportunities = await getOpportunities({ minROI: 30 });
      setFeaturedOpportunities(opportunities.slice(0, 4));
    }
    loadFeatured();
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const cards = await searchCards(query);
      const analyses: ArbitrageAnalysis[] = [];

      for (const card of cards.slice(0, 10)) {
        const analysis = await getArbitrageAnalysis(card.id);
        if (analysis) {
          analyses.push(analysis);
        }
      }

      setSearchResults(analyses.sort((a, b) => b.roiPercentage - a.roiPercentage));
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleAddToWatchlist = (cardId: string) => {
    // TODO: Implement watchlist functionality with Supabase
    console.log("Add to watchlist:", cardId);
    alert("Watchlist feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Find Profitable Card
            <span className="text-primary-600"> Grading Opportunities</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Instantly identify which cards in your collection are worth grading.
            Analyze ROI potential between raw and graded cards.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <SearchBar
              onSearch={handleSearch}
              isLoading={isLoading}
              placeholder="Search by player, year, set, or card number..."
            />
          </div>
        </div>

        {/* Stats Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1000+</p>
              <p className="text-sm text-gray-500">Cards Analyzed</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">$50K+</p>
              <p className="text-sm text-gray-500">Potential ROI Found</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">Real-time</p>
              <p className="text-sm text-gray-500">Price Updates</p>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Search Results
              {searchResults.length > 0 && (
                <span className="text-gray-400 font-normal text-lg ml-2">
                  ({searchResults.length} found)
                </span>
              )}
            </h2>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse"
                  >
                    <div className="h-6 bg-gray-200 rounded mb-4 w-3/4" />
                    <div className="h-4 bg-gray-200 rounded mb-2 w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-16 bg-gray-100 rounded mt-4" />
                    <div className="h-8 bg-gray-200 rounded mt-4" />
                  </div>
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {searchResults.map((analysis) => (
                  <ArbitrageCard
                    key={analysis.card.id}
                    analysis={analysis}
                    onAddToWatchlist={() => handleAddToWatchlist(analysis.card.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  No cards found for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Try a different search term
                </p>
              </div>
            )}
          </div>
        )}

        {/* Featured Opportunities */}
        {!searchQuery && featuredOpportunities.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Top Opportunities
              </h2>
              <a
                href="/opportunities"
                className="text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                View All →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredOpportunities.map((analysis) => (
                <ArbitrageCard
                  key={analysis.card.id}
                  analysis={analysis}
                  onAddToWatchlist={() => handleAddToWatchlist(analysis.card.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* PSA Cert Lookup */}
        {!searchQuery && (
          <div className="mt-12">
            <CertLookup />
          </div>
        )}

        {/* How It Works */}
        {!searchQuery && (
          <div className="mt-12 bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">1</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Search</h3>
                <p className="text-gray-600 text-sm">
                  Enter a player name, year, set, or card number to find your card.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">2</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Analyze</h3>
                <p className="text-gray-600 text-sm">
                  We calculate expected ROI based on raw/graded prices and grade
                  probability.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-600">3</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Decide</h3>
                <p className="text-gray-600 text-sm">
                  Get a clear verdict on whether the card is worth submitting for
                  grading.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} CardScout. Built for sports card
            enthusiasts.
          </p>
        </div>
      </footer>
    </div>
  );
}
