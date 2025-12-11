"use client";

import type { PopulationData } from "@/types";

interface GradeProbabilityChartProps {
  populationData: PopulationData[];
}

export default function GradeProbabilityChart({
  populationData,
}: GradeProbabilityChartProps) {
  if (!populationData.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        No population data available
      </div>
    );
  }

  const data = populationData[0]; // Use primary grading company

  const gradeColors: Record<string, string> = {
    "10": "bg-green-500",
    "9.5": "bg-emerald-500",
    "9": "bg-yellow-500",
    "8": "bg-orange-500",
    "7": "bg-red-400",
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Grade Distribution</h3>
        <span className="text-sm text-gray-500">
          {data.company} - {data.total.toLocaleString()} total graded
        </span>
      </div>

      {/* Bar Chart */}
      <div className="space-y-3">
        {data.distribution.map((item) => (
          <div key={item.grade} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-gray-700">Grade {item.grade}</span>
              <span className="text-gray-500">
                {item.count.toLocaleString()} ({item.percentage}%)
              </span>
            </div>
            <div className="h-6 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  gradeColors[item.grade] || "bg-gray-500"
                }`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Legend / Donut Chart Alternative */}
      <div className="flex items-center justify-center gap-6 pt-4 border-t border-gray-100">
        {data.distribution.map((item) => (
          <div key={item.grade} className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                gradeColors[item.grade] || "bg-gray-500"
              }`}
            />
            <span className="text-sm text-gray-600">
              {item.grade}: {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
