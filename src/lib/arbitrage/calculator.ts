import type {
  ArbitrageAnalysis,
  Card,
  GradedPrice,
  GradingCompany,
  PopulationData,
} from "@/types";

// Grading costs as of Dec 2025
export const GRADING_COSTS: Record<
  GradingCompany,
  Record<"economy" | "regular" | "express", { cost: number; turnaround: string }>
> = {
  PSA: {
    economy: { cost: 25, turnaround: "60+ days" },
    regular: { cost: 75, turnaround: "30 days" },
    express: { cost: 150, turnaround: "10 days" },
  },
  BGS: {
    economy: { cost: 30, turnaround: "60+ days" },
    regular: { cost: 100, turnaround: "15 days" },
    express: { cost: 100, turnaround: "15 days" }, // BGS doesn't have express, use expedite
  },
  SGC: {
    economy: { cost: 25, turnaround: "45 days" },
    regular: { cost: 25, turnaround: "45 days" },
    express: { cost: 50, turnaround: "20 days" },
  },
};

// Default grade weights when pop data is unavailable
export const DEFAULT_GRADE_DISTRIBUTION = {
  "10": 0.25,
  "9.5": 0.15, // BGS only
  "9": 0.40,
  "8": 0.20,
};

export interface CalculationInput {
  card: Card;
  rawPrice: number;
  gradedPrices: GradedPrice[];
  populationData?: PopulationData[];
  gradingCompany: GradingCompany;
  gradingTier: "economy" | "regular" | "express";
}

export function calculateExpectedValue(
  gradedPrices: GradedPrice[],
  populationData?: PopulationData[],
  company: GradingCompany = "PSA"
): number {
  const companyPrices = gradedPrices.filter((p) => p.company === company);

  if (companyPrices.length === 0) {
    return 0;
  }

  // Get grade distribution from pop data or use defaults
  let distribution: Record<string, number> = {};

  const popData = populationData?.find((p) => p.company === company);
  if (popData && popData.distribution.length > 0) {
    popData.distribution.forEach((d) => {
      distribution[d.grade] = d.percentage / 100;
    });
  } else {
    distribution = DEFAULT_GRADE_DISTRIBUTION;
  }

  // Calculate weighted expected value
  let expectedValue = 0;
  companyPrices.forEach((price) => {
    const weight = distribution[price.grade] || 0;
    expectedValue += price.price * weight;
  });

  return expectedValue;
}

export function calculateArbitrage(input: CalculationInput): ArbitrageAnalysis {
  const { card, rawPrice, gradedPrices, populationData, gradingCompany, gradingTier } =
    input;

  const gradingCost = GRADING_COSTS[gradingCompany][gradingTier].cost;
  const expectedValue = calculateExpectedValue(gradedPrices, populationData, gradingCompany);
  const netROI = expectedValue - rawPrice - gradingCost;
  const roiPercentage = rawPrice > 0 ? (netROI / (rawPrice + gradingCost)) * 100 : 0;

  // Determine verdict based on ROI thresholds
  let verdict: ArbitrageAnalysis["verdict"];
  if (roiPercentage >= 30 || netROI >= 100) {
    verdict = "strong_buy";
  } else if (roiPercentage >= 15 || netROI >= 50) {
    verdict = "marginal";
  } else {
    verdict = "pass";
  }

  return {
    card,
    rawPrice,
    gradedPrices,
    populationData: populationData || [],
    gradingCost,
    expectedValue,
    netROI,
    roiPercentage,
    verdict,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercentage(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(0)}%`;
}

export function getVerdictLabel(verdict: ArbitrageAnalysis["verdict"]): string {
  switch (verdict) {
    case "strong_buy":
      return "Strong Buy";
    case "marginal":
      return "Marginal";
    case "pass":
      return "Pass";
  }
}

export function getVerdictColor(verdict: ArbitrageAnalysis["verdict"]): string {
  switch (verdict) {
    case "strong_buy":
      return "text-green-600";
    case "marginal":
      return "text-yellow-600";
    case "pass":
      return "text-red-600";
  }
}
