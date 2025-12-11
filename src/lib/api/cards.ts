import type { ArbitrageAnalysis, Card, GradingCompany, SearchFilters, Sport } from "@/types";
import { calculateArbitrage } from "@/lib/arbitrage/calculator";
import {
  searchCards as mockSearch,
  getCardById as mockGetCard,
  getPrices,
  getPopulation,
  MOCK_CARDS,
} from "./mock-data";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function searchCards(
  query: string,
  filters?: SearchFilters
): Promise<Card[]> {
  await delay(300); // Simulate network latency

  let results = query ? mockSearch(query, filters?.sport) : MOCK_CARDS;

  // Apply additional filters
  if (filters?.era) {
    const cutoffYear = 2015;
    results = results.filter((card) =>
      filters.era === "modern" ? card.year >= cutoffYear : card.year < cutoffYear
    );
  }

  return results;
}

export async function getCardById(id: string): Promise<Card | null> {
  await delay(200);
  return mockGetCard(id) || null;
}

export async function getArbitrageAnalysis(
  cardId: string,
  gradingCompany: GradingCompany = "PSA",
  gradingTier: "economy" | "regular" | "express" = "economy"
): Promise<ArbitrageAnalysis | null> {
  await delay(400);

  const card = mockGetCard(cardId);
  if (!card) return null;

  const prices = getPrices(cardId);
  if (!prices) return null;

  const population = getPopulation(cardId);

  return calculateArbitrage({
    card,
    rawPrice: prices.raw,
    gradedPrices: prices.graded,
    populationData: population,
    gradingCompany,
    gradingTier,
  });
}

export async function getOpportunities(
  filters?: SearchFilters
): Promise<ArbitrageAnalysis[]> {
  await delay(500);

  const cards = await searchCards("", filters);
  const analyses: ArbitrageAnalysis[] = [];

  for (const card of cards) {
    const analysis = await getArbitrageAnalysis(
      card.id,
      filters?.gradingCompany || "PSA",
      "economy"
    );
    if (analysis) {
      // Apply ROI filter
      if (filters?.minROI && analysis.roiPercentage < filters.minROI) {
        continue;
      }
      // Apply price range filter
      if (filters?.minPrice && analysis.rawPrice < filters.minPrice) {
        continue;
      }
      if (filters?.maxPrice && analysis.rawPrice > filters.maxPrice) {
        continue;
      }
      analyses.push(analysis);
    }
  }

  // Sort by ROI percentage (highest first)
  return analyses.sort((a, b) => b.roiPercentage - a.roiPercentage);
}

export function getSportLabel(sport: Sport): string {
  const labels: Record<Sport, string> = {
    baseball: "Baseball",
    basketball: "Basketball",
    football: "Football",
    hockey: "Hockey",
    soccer: "Soccer",
  };
  return labels[sport];
}
