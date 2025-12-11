"use client";

import { useState } from "react";
import { Search, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import type { PopulationData } from "@/types";

interface PSACardInfo {
  certNumber: string;
  specId: number;
  year: string;
  brand: string;
  category: string;
  cardNumber: string;
  subject: string;
  variety: string;
  grade: string;
  gradeDescription: string;
}

interface CertLookupResult {
  card: PSACardInfo;
  population: PopulationData;
}

export default function CertLookup() {
  const [certNumber, setCertNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CertLookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async () => {
    if (!certNumber.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `/api/psa/cert?certNumber=${encodeURIComponent(certNumber.trim())}`
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to lookup certificate");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleLookup();
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        PSA Cert Lookup
      </h2>
      <p className="text-sm text-gray-500 mb-4">
        Enter a PSA certification number to get real population data
      </p>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={certNumber}
            onChange={(e) => setCertNumber(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter PSA cert number..."
            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
          />
        </div>
        <button
          onClick={handleLookup}
          disabled={isLoading || !certNumber.trim()}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          Lookup
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mt-4 space-y-4">
          {/* Card Info */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-green-800">Card Found</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-500">Subject:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.subject}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Year:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.year}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Brand:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.brand}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Card #:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.cardNumber}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Grade:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.gradeDescription || result.card.grade}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Spec ID:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {result.card.specId}
                </span>
              </div>
            </div>
          </div>

          {/* Population Data */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">
              Population Report ({result.population.total.toLocaleString()} total)
            </h3>
            <div className="space-y-2">
              {result.population.distribution.map((item) => (
                <div key={item.grade} className="flex items-center gap-3">
                  <span className="w-16 text-sm font-medium text-gray-700">
                    PSA {item.grade}
                  </span>
                  <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.grade === "10"
                          ? "bg-green-500"
                          : item.grade === "9"
                          ? "bg-yellow-500"
                          : "bg-orange-500"
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="w-20 text-right text-sm text-gray-600">
                    {item.count.toLocaleString()} ({item.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
