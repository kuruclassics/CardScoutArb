// Card and arbitrage types

export interface Card {
  id: string;
  player: string;
  year: number;
  set: string;
  cardNumber: string;
  variant?: string;
  sport: Sport;
  imageUrl?: string;
}

export type Sport = "baseball" | "basketball" | "football" | "hockey" | "soccer";

export type GradingCompany = "PSA" | "BGS" | "SGC";

export interface GradedPrice {
  grade: string;
  price: number;
  company: GradingCompany;
}

export interface PopulationData {
  company: GradingCompany;
  total: number;
  distribution: {
    grade: string;
    count: number;
    percentage: number;
  }[];
}

export interface GradingCost {
  company: GradingCompany;
  tier: "economy" | "regular" | "express";
  cost: number;
  turnaround: string;
}

export interface ArbitrageAnalysis {
  card: Card;
  rawPrice: number;
  gradedPrices: GradedPrice[];
  populationData: PopulationData[];
  gradingCost: number;
  expectedValue: number;
  netROI: number;
  roiPercentage: number;
  verdict: "strong_buy" | "marginal" | "pass";
}

export interface SearchFilters {
  sport?: Sport;
  era?: "modern" | "vintage";
  gradingCompany?: GradingCompany;
  minROI?: number;
  minPrice?: number;
  maxPrice?: number;
}

export interface UserSettings {
  defaultMinROI: number;
  defaultMinProfit: number;
  preferredGradingCompany: GradingCompany;
  preferredGradingTier: "economy" | "regular" | "express";
}

export interface WatchlistItem {
  id: string;
  userId: string;
  cardId: string;
  card: Card;
  addedAt: string;
  cachedAnalysis?: ArbitrageAnalysis;
}

// API response types
export interface SearchResponse {
  cards: Card[];
  total: number;
}

export interface PriceData {
  raw: number;
  psa10: number;
  psa9: number;
  psa8: number;
  bgs10: number;
  bgs95: number;
  bgs9: number;
  sgc10: number;
  sgc9: number;
}
