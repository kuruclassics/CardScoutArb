// PSA API Integration
// Documentation: https://www.psacard.com/publicapi/documentation

const PSA_API_BASE = "https://api.psacard.com/publicapi";

interface PSACertResponse {
  PSACert?: {
    CertNumber: string;
    SpecID: number;
    SpecNumber: string;
    Year: string;
    Brand: string;
    Category: string;
    CardNumber: string;
    Subject: string;
    Variety: string;
    GradeDescription: string;
    CardGrade: string;
    TotalPopulation: number;
    TotalPopulationWithQualifier: number;
    PopulationHigher: number;
  };
  DNACert?: unknown;
}

interface PSAPopResponse {
  SpecID: number;
  Description: string;
  PSAPop?: {
    Total: number;
    Auth: number;
    Grade1: number;
    Grade2: number;
    Grade3: number;
    Grade4: number;
    Grade5: number;
    Grade6: number;
    Grade7: number;
    Grade8: number;
    Grade9: number;
    Grade10: number;
    // Half grades
    Grade1_5: number;
    Grade2_5: number;
    Grade3_5: number;
    Grade4_5: number;
    Grade5_5: number;
    Grade6_5: number;
    Grade7_5: number;
    Grade8_5: number;
  };
  PSADNAPop?: unknown;
}

export interface PSACardInfo {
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

export interface PSAPopulationData {
  specId: number;
  description: string;
  total: number;
  grades: {
    grade: string;
    count: number;
    percentage: number;
  }[];
}

async function psaFetch<T>(endpoint: string): Promise<T | null> {
  const token = process.env.PSA_API_TOKEN;

  if (!token) {
    console.warn("PSA_API_TOKEN not configured");
    return null;
  }

  try {
    const response = await fetch(`${PSA_API_BASE}${endpoint}`, {
      headers: {
        Authorization: `bearer ${token}`,
        Accept: "application/json",
      },
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      console.error(`PSA API error: ${response.status} ${response.statusText}`);
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("PSA API fetch error:", error);
    return null;
  }
}

/**
 * Get card information by PSA certification number
 */
export async function getCardByCertNumber(
  certNumber: string
): Promise<PSACardInfo | null> {
  const data = await psaFetch<PSACertResponse>(
    `/cert/GetByCertNumber/${certNumber}`
  );

  if (!data?.PSACert) {
    return null;
  }

  const cert = data.PSACert;
  return {
    certNumber: cert.CertNumber,
    specId: cert.SpecID,
    year: cert.Year,
    brand: cert.Brand,
    category: cert.Category,
    cardNumber: cert.CardNumber,
    subject: cert.Subject,
    variety: cert.Variety,
    grade: cert.CardGrade,
    gradeDescription: cert.GradeDescription,
  };
}

/**
 * Get population data by PSA Spec ID
 */
export async function getPopulationBySpecId(
  specId: number
): Promise<PSAPopulationData | null> {
  const data = await psaFetch<PSAPopResponse>(
    `/pop/GetPSASpecPopulation/${specId}`
  );

  if (!data?.PSAPop) {
    return null;
  }

  const pop = data.PSAPop;
  const total = pop.Total || 0;

  // Build grade distribution for grades 8, 9, 10 (most relevant for arbitrage)
  const grades = [
    { grade: "10", count: pop.Grade10 || 0 },
    { grade: "9", count: pop.Grade9 || 0 },
    { grade: "8", count: pop.Grade8 || 0 },
    { grade: "7", count: pop.Grade7 || 0 },
  ].map((g) => ({
    ...g,
    percentage: total > 0 ? Math.round((g.count / total) * 100) : 0,
  }));

  return {
    specId: data.SpecID,
    description: data.Description,
    total,
    grades,
  };
}

/**
 * Lookup card and population data by cert number
 */
export async function lookupByCertNumber(certNumber: string): Promise<{
  card: PSACardInfo;
  population: PSAPopulationData;
} | null> {
  const card = await getCardByCertNumber(certNumber);
  if (!card) return null;

  const population = await getPopulationBySpecId(card.specId);
  if (!population) return null;

  return { card, population };
}

/**
 * Convert PSA population data to our app's PopulationData format
 */
export function convertToPopulationData(psaPop: PSAPopulationData) {
  return {
    company: "PSA" as const,
    total: psaPop.total,
    distribution: psaPop.grades.map((g) => ({
      grade: g.grade,
      count: g.count,
      percentage: g.percentage,
    })),
  };
}
