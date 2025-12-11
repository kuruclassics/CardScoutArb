import type { Card, GradedPrice, PopulationData, Sport } from "@/types";

// Mock card database for development
export const MOCK_CARDS: Card[] = [
  {
    id: "1",
    player: "Luis Robert",
    year: 2020,
    set: "Topps Chrome",
    cardNumber: "60",
    sport: "baseball",
    imageUrl: "/cards/luis-robert.jpg",
  },
  {
    id: "2",
    player: "Jasson Dominguez",
    year: 2023,
    set: "Bowman Chrome",
    cardNumber: "BCP-1",
    variant: "1st Bowman",
    sport: "baseball",
    imageUrl: "/cards/jasson-dominguez.jpg",
  },
  {
    id: "3",
    player: "Anthony Edwards",
    year: 2020,
    set: "Panini Prizm",
    cardNumber: "258",
    sport: "basketball",
    imageUrl: "/cards/anthony-edwards.jpg",
  },
  {
    id: "4",
    player: "Victor Wembanyama",
    year: 2023,
    set: "Panini Prizm",
    cardNumber: "275",
    sport: "basketball",
    imageUrl: "/cards/wembanyama.jpg",
  },
  {
    id: "5",
    player: "CJ Stroud",
    year: 2023,
    set: "Panini Prizm",
    cardNumber: "301",
    sport: "football",
    imageUrl: "/cards/cj-stroud.jpg",
  },
  {
    id: "6",
    player: "Caleb Williams",
    year: 2024,
    set: "Panini Prizm",
    cardNumber: "401",
    sport: "football",
    imageUrl: "/cards/caleb-williams.jpg",
  },
  {
    id: "7",
    player: "Connor Bedard",
    year: 2023,
    set: "Upper Deck",
    cardNumber: "201",
    variant: "Young Guns",
    sport: "hockey",
    imageUrl: "/cards/connor-bedard.jpg",
  },
  {
    id: "8",
    player: "Shohei Ohtani",
    year: 2018,
    set: "Topps Chrome",
    cardNumber: "150",
    sport: "baseball",
    imageUrl: "/cards/shohei-ohtani.jpg",
  },
  {
    id: "9",
    player: "Luka Doncic",
    year: 2018,
    set: "Panini Prizm",
    cardNumber: "280",
    sport: "basketball",
    imageUrl: "/cards/luka-doncic.jpg",
  },
  {
    id: "10",
    player: "Patrick Mahomes",
    year: 2017,
    set: "Panini Prizm",
    cardNumber: "269",
    sport: "football",
    imageUrl: "/cards/patrick-mahomes.jpg",
  },
  {
    id: "11",
    player: "Juan Soto",
    year: 2018,
    set: "Topps Chrome Update",
    cardNumber: "HMT55",
    sport: "baseball",
    imageUrl: "/cards/juan-soto.jpg",
  },
  {
    id: "12",
    player: "Jayson Tatum",
    year: 2017,
    set: "Panini Prizm",
    cardNumber: "16",
    sport: "basketball",
    imageUrl: "/cards/jayson-tatum.jpg",
  },
];

// Mock price data
export const MOCK_PRICES: Record<string, { raw: number; graded: GradedPrice[] }> = {
  "1": {
    raw: 50,
    graded: [
      { grade: "10", price: 300, company: "PSA" },
      { grade: "9", price: 80, company: "PSA" },
      { grade: "8", price: 40, company: "PSA" },
      { grade: "10", price: 250, company: "BGS" },
      { grade: "9.5", price: 180, company: "BGS" },
      { grade: "9", price: 70, company: "BGS" },
      { grade: "10", price: 200, company: "SGC" },
      { grade: "9", price: 60, company: "SGC" },
    ],
  },
  "2": {
    raw: 150,
    graded: [
      { grade: "10", price: 800, company: "PSA" },
      { grade: "9", price: 300, company: "PSA" },
      { grade: "8", price: 180, company: "PSA" },
      { grade: "10", price: 650, company: "BGS" },
      { grade: "9.5", price: 450, company: "BGS" },
      { grade: "9", price: 250, company: "BGS" },
      { grade: "10", price: 500, company: "SGC" },
      { grade: "9", price: 200, company: "SGC" },
    ],
  },
  "3": {
    raw: 80,
    graded: [
      { grade: "10", price: 450, company: "PSA" },
      { grade: "9", price: 120, company: "PSA" },
      { grade: "8", price: 70, company: "PSA" },
      { grade: "10", price: 380, company: "BGS" },
      { grade: "9.5", price: 280, company: "BGS" },
      { grade: "9", price: 100, company: "BGS" },
      { grade: "10", price: 300, company: "SGC" },
      { grade: "9", price: 90, company: "SGC" },
    ],
  },
  "4": {
    raw: 200,
    graded: [
      { grade: "10", price: 1200, company: "PSA" },
      { grade: "9", price: 450, company: "PSA" },
      { grade: "8", price: 280, company: "PSA" },
      { grade: "10", price: 1000, company: "BGS" },
      { grade: "9.5", price: 700, company: "BGS" },
      { grade: "9", price: 380, company: "BGS" },
      { grade: "10", price: 800, company: "SGC" },
      { grade: "9", price: 300, company: "SGC" },
    ],
  },
  "5": {
    raw: 60,
    graded: [
      { grade: "10", price: 350, company: "PSA" },
      { grade: "9", price: 100, company: "PSA" },
      { grade: "8", price: 55, company: "PSA" },
      { grade: "10", price: 300, company: "BGS" },
      { grade: "9.5", price: 200, company: "BGS" },
      { grade: "9", price: 85, company: "BGS" },
      { grade: "10", price: 250, company: "SGC" },
      { grade: "9", price: 75, company: "SGC" },
    ],
  },
  "6": {
    raw: 100,
    graded: [
      { grade: "10", price: 600, company: "PSA" },
      { grade: "9", price: 180, company: "PSA" },
      { grade: "8", price: 110, company: "PSA" },
      { grade: "10", price: 500, company: "BGS" },
      { grade: "9.5", price: 350, company: "BGS" },
      { grade: "9", price: 150, company: "BGS" },
      { grade: "10", price: 400, company: "SGC" },
      { grade: "9", price: 130, company: "SGC" },
    ],
  },
  "7": {
    raw: 300,
    graded: [
      { grade: "10", price: 1800, company: "PSA" },
      { grade: "9", price: 650, company: "PSA" },
      { grade: "8", price: 400, company: "PSA" },
      { grade: "10", price: 1500, company: "BGS" },
      { grade: "9.5", price: 1000, company: "BGS" },
      { grade: "9", price: 550, company: "BGS" },
      { grade: "10", price: 1200, company: "SGC" },
      { grade: "9", price: 500, company: "SGC" },
    ],
  },
  "8": {
    raw: 150,
    graded: [
      { grade: "10", price: 900, company: "PSA" },
      { grade: "9", price: 350, company: "PSA" },
      { grade: "8", price: 200, company: "PSA" },
      { grade: "10", price: 750, company: "BGS" },
      { grade: "9.5", price: 500, company: "BGS" },
      { grade: "9", price: 300, company: "BGS" },
      { grade: "10", price: 600, company: "SGC" },
      { grade: "9", price: 250, company: "SGC" },
    ],
  },
  "9": {
    raw: 250,
    graded: [
      { grade: "10", price: 1500, company: "PSA" },
      { grade: "9", price: 550, company: "PSA" },
      { grade: "8", price: 320, company: "PSA" },
      { grade: "10", price: 1300, company: "BGS" },
      { grade: "9.5", price: 900, company: "BGS" },
      { grade: "9", price: 480, company: "BGS" },
      { grade: "10", price: 1000, company: "SGC" },
      { grade: "9", price: 400, company: "SGC" },
    ],
  },
  "10": {
    raw: 400,
    graded: [
      { grade: "10", price: 2500, company: "PSA" },
      { grade: "9", price: 900, company: "PSA" },
      { grade: "8", price: 550, company: "PSA" },
      { grade: "10", price: 2200, company: "BGS" },
      { grade: "9.5", price: 1500, company: "BGS" },
      { grade: "9", price: 800, company: "BGS" },
      { grade: "10", price: 1800, company: "SGC" },
      { grade: "9", price: 700, company: "SGC" },
    ],
  },
  "11": {
    raw: 120,
    graded: [
      { grade: "10", price: 700, company: "PSA" },
      { grade: "9", price: 220, company: "PSA" },
      { grade: "8", price: 130, company: "PSA" },
      { grade: "10", price: 580, company: "BGS" },
      { grade: "9.5", price: 400, company: "BGS" },
      { grade: "9", price: 190, company: "BGS" },
      { grade: "10", price: 480, company: "SGC" },
      { grade: "9", price: 160, company: "SGC" },
    ],
  },
  "12": {
    raw: 90,
    graded: [
      { grade: "10", price: 500, company: "PSA" },
      { grade: "9", price: 150, company: "PSA" },
      { grade: "8", price: 85, company: "PSA" },
      { grade: "10", price: 420, company: "BGS" },
      { grade: "9.5", price: 300, company: "BGS" },
      { grade: "9", price: 130, company: "BGS" },
      { grade: "10", price: 350, company: "SGC" },
      { grade: "9", price: 110, company: "SGC" },
    ],
  },
};

// Mock population data
export const MOCK_POPULATION: Record<string, PopulationData[]> = {
  "1": [
    {
      company: "PSA",
      total: 10000,
      distribution: [
        { grade: "10", count: 4000, percentage: 40 },
        { grade: "9", count: 4500, percentage: 45 },
        { grade: "8", count: 1500, percentage: 15 },
      ],
    },
  ],
  "2": [
    {
      company: "PSA",
      total: 5000,
      distribution: [
        { grade: "10", count: 1250, percentage: 25 },
        { grade: "9", count: 2000, percentage: 40 },
        { grade: "8", count: 1750, percentage: 35 },
      ],
    },
  ],
  "3": [
    {
      company: "PSA",
      total: 15000,
      distribution: [
        { grade: "10", count: 5250, percentage: 35 },
        { grade: "9", count: 6750, percentage: 45 },
        { grade: "8", count: 3000, percentage: 20 },
      ],
    },
  ],
  "4": [
    {
      company: "PSA",
      total: 3000,
      distribution: [
        { grade: "10", count: 900, percentage: 30 },
        { grade: "9", count: 1350, percentage: 45 },
        { grade: "8", count: 750, percentage: 25 },
      ],
    },
  ],
  "5": [
    {
      company: "PSA",
      total: 8000,
      distribution: [
        { grade: "10", count: 2800, percentage: 35 },
        { grade: "9", count: 3600, percentage: 45 },
        { grade: "8", count: 1600, percentage: 20 },
      ],
    },
  ],
  "6": [
    {
      company: "PSA",
      total: 2000,
      distribution: [
        { grade: "10", count: 600, percentage: 30 },
        { grade: "9", count: 900, percentage: 45 },
        { grade: "8", count: 500, percentage: 25 },
      ],
    },
  ],
  "7": [
    {
      company: "PSA",
      total: 4000,
      distribution: [
        { grade: "10", count: 1200, percentage: 30 },
        { grade: "9", count: 1800, percentage: 45 },
        { grade: "8", count: 1000, percentage: 25 },
      ],
    },
  ],
  "8": [
    {
      company: "PSA",
      total: 25000,
      distribution: [
        { grade: "10", count: 7500, percentage: 30 },
        { grade: "9", count: 11250, percentage: 45 },
        { grade: "8", count: 6250, percentage: 25 },
      ],
    },
  ],
  "9": [
    {
      company: "PSA",
      total: 30000,
      distribution: [
        { grade: "10", count: 9000, percentage: 30 },
        { grade: "9", count: 13500, percentage: 45 },
        { grade: "8", count: 7500, percentage: 25 },
      ],
    },
  ],
  "10": [
    {
      company: "PSA",
      total: 40000,
      distribution: [
        { grade: "10", count: 12000, percentage: 30 },
        { grade: "9", count: 18000, percentage: 45 },
        { grade: "8", count: 10000, percentage: 25 },
      ],
    },
  ],
  "11": [
    {
      company: "PSA",
      total: 12000,
      distribution: [
        { grade: "10", count: 3600, percentage: 30 },
        { grade: "9", count: 5400, percentage: 45 },
        { grade: "8", count: 3000, percentage: 25 },
      ],
    },
  ],
  "12": [
    {
      company: "PSA",
      total: 18000,
      distribution: [
        { grade: "10", count: 5400, percentage: 30 },
        { grade: "9", count: 8100, percentage: 45 },
        { grade: "8", count: 4500, percentage: 25 },
      ],
    },
  ],
};

// Search function
export function searchCards(query: string, sport?: Sport): Card[] {
  const lowerQuery = query.toLowerCase();
  return MOCK_CARDS.filter((card) => {
    const matchesQuery =
      card.player.toLowerCase().includes(lowerQuery) ||
      card.set.toLowerCase().includes(lowerQuery) ||
      card.cardNumber.toLowerCase().includes(lowerQuery) ||
      (card.variant && card.variant.toLowerCase().includes(lowerQuery));

    const matchesSport = !sport || card.sport === sport;

    return matchesQuery && matchesSport;
  });
}

// Get card by ID
export function getCardById(id: string): Card | undefined {
  return MOCK_CARDS.find((card) => card.id === id);
}

// Get prices for a card
export function getPrices(cardId: string) {
  return MOCK_PRICES[cardId];
}

// Get population data for a card
export function getPopulation(cardId: string) {
  return MOCK_POPULATION[cardId];
}
