import { NextRequest, NextResponse } from "next/server";
import { getPopulationBySpecId, convertToPopulationData } from "@/lib/api/psa";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const specId = searchParams.get("specId");

  if (!specId) {
    return NextResponse.json(
      { error: "specId parameter is required" },
      { status: 400 }
    );
  }

  const specIdNum = parseInt(specId, 10);
  if (isNaN(specIdNum)) {
    return NextResponse.json(
      { error: "Invalid specId format" },
      { status: 400 }
    );
  }

  try {
    const population = await getPopulationBySpecId(specIdNum);

    if (!population) {
      return NextResponse.json(
        { error: "Population data not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(convertToPopulationData(population));
  } catch (error) {
    console.error("PSA pop lookup error:", error);
    return NextResponse.json(
      { error: "Failed to fetch population data" },
      { status: 500 }
    );
  }
}
