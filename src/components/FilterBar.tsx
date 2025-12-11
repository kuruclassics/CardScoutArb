"use client";

import { useState } from "react";
import { Filter, ChevronDown, X } from "lucide-react";
import type { SearchFilters, Sport, GradingCompany } from "@/types";

interface FilterBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

const SPORTS: { value: Sport; label: string }[] = [
  { value: "baseball", label: "Baseball" },
  { value: "basketball", label: "Basketball" },
  { value: "football", label: "Football" },
  { value: "hockey", label: "Hockey" },
  { value: "soccer", label: "Soccer" },
];

const GRADING_COMPANIES: { value: GradingCompany; label: string }[] = [
  { value: "PSA", label: "PSA" },
  { value: "BGS", label: "BGS" },
  { value: "SGC", label: "SGC" },
];

const ROI_OPTIONS = [
  { value: 0, label: "Any ROI" },
  { value: 15, label: "15%+" },
  { value: 30, label: "30%+" },
  { value: 50, label: "50%+" },
  { value: 100, label: "100%+" },
];

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const activeFilterCount = [
    filters.sport,
    filters.era,
    filters.gradingCompany,
    filters.minROI && filters.minROI > 0,
  ].filter(Boolean).length;

  const clearFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Filter Toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-500" />
          <span className="font-medium text-gray-700">Filters</span>
          {activeFilterCount > 0 && (
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Filter Options */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-gray-100 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Sport */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sport
              </label>
              <select
                value={filters.sport || ""}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    sport: (e.target.value as Sport) || undefined,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">All Sports</option>
                {SPORTS.map((sport) => (
                  <option key={sport.value} value={sport.value}>
                    {sport.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Era */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Era
              </label>
              <select
                value={filters.era || ""}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    era: (e.target.value as "modern" | "vintage") || undefined,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">All Eras</option>
                <option value="modern">Modern (2015+)</option>
                <option value="vintage">Vintage (Pre-2015)</option>
              </select>
            </div>

            {/* Grading Company */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Grading Company
              </label>
              <select
                value={filters.gradingCompany || ""}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    gradingCompany: (e.target.value as GradingCompany) || undefined,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                <option value="">All Companies</option>
                {GRADING_COMPANIES.map((company) => (
                  <option key={company.value} value={company.value}>
                    {company.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Minimum ROI */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Minimum ROI
              </label>
              <select
                value={filters.minROI || 0}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    minROI: Number(e.target.value) || undefined,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              >
                {ROI_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="mt-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
