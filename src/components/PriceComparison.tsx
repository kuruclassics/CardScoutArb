"use client";

import type { GradedPrice, GradingCompany } from "@/types";
import { formatCurrency } from "@/lib/arbitrage/calculator";

interface PriceComparisonProps {
  rawPrice: number;
  gradedPrices: GradedPrice[];
  selectedCompany?: GradingCompany;
}

export default function PriceComparison({
  rawPrice,
  gradedPrices,
  selectedCompany,
}: PriceComparisonProps) {
  const companies: GradingCompany[] = ["PSA", "BGS", "SGC"];

  const getPriceForGrade = (company: GradingCompany, grade: string) => {
    const price = gradedPrices.find(
      (p) => p.company === company && p.grade === grade
    );
    return price?.price;
  };

  const grades = ["10", "9.5", "9", "8"];

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900">Price Comparison</h3>

      {/* Raw Price */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Raw (Ungraded)</span>
          <span className="text-xl font-bold text-gray-900">
            {formatCurrency(rawPrice)}
          </span>
        </div>
      </div>

      {/* Graded Prices Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                Grade
              </th>
              {companies.map((company) => (
                <th
                  key={company}
                  className={`text-center py-3 px-4 text-sm font-medium ${
                    selectedCompany === company
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-500"
                  }`}
                >
                  {company}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grades.map((grade) => {
              // Skip 9.5 for non-BGS
              const hasPrices = companies.some(
                (company) => getPriceForGrade(company, grade) !== undefined
              );
              if (!hasPrices) return null;

              return (
                <tr key={grade} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <span className="font-medium text-gray-900">{grade}</span>
                  </td>
                  {companies.map((company) => {
                    const price = getPriceForGrade(company, grade);
                    const spread = price ? price - rawPrice : null;
                    return (
                      <td
                        key={company}
                        className={`text-center py-3 px-4 ${
                          selectedCompany === company ? "bg-primary-50" : ""
                        }`}
                      >
                        {price ? (
                          <div>
                            <span className="font-semibold text-gray-900">
                              {formatCurrency(price)}
                            </span>
                            {spread && spread > 0 && (
                              <span className="block text-xs text-green-600">
                                +{formatCurrency(spread)}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
