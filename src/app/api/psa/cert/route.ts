import { NextRequest, NextResponse } from "next/server";
import { lookupByCertNumber, convertToPopulationData } from "@/lib/api/psa";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const certNumber = searchParams.get("certNumber");

  if (!certNumber) {
    return NextResponse.json(
      { error: "certNumber parameter is required" },
      { status: 400 }
    );
  }

  // Validate cert number format (should be numeric)
  if (!/^\d+$/.test(certNumber)) {
    return NextResponse.json(
      { error: "Invalid cert number format" },
      { status: 400 }
    );
  }

  try {
    const result = await lookupByCertNumber(certNumber);

    if (!result) {
      return NextResponse.json(
        { error: "Card not found or PSA API unavailable" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      card: result.card,
      population: convertToPopulationData(result.population),
    });
  } catch (error) {
    console.error("PSA cert lookup error:", error);
    return NextResponse.json(
      { error: "Failed to fetch card data" },
      { status: 500 }
    );
  }
}
