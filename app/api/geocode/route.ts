import { NextResponse } from "next/server";

// Placeholder for geocoding API
// This will be implemented in later phases
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");

  if (!city) {
    return NextResponse.json(
      { error: "City parameter is required" },
      { status: 400 }
    );
  }

  // Placeholder response
  return NextResponse.json({
    city,
    latitude: 0,
    longitude: 0,
    message: "Geocoding API will be implemented in Phase 3",
  });
}

