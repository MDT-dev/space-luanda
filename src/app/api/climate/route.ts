import { type NextRequest, NextResponse } from "next/server";
import {
  fetchNASAClimateData,
  calculateEvapotranspiration,
  calculateGDD,
} from "@/lib/nasa-api";
import { detectOpportunities } from "@/lib/opportunity-detector";

export async function GET(request: NextRequest) {
  
  const searchParams = request.nextUrl.searchParams;
  const lat = Number.parseFloat(searchParams.get("lat") || "-8.8383");
  const lon = Number.parseFloat(searchParams.get("lon") || "13.2344");
  const days = Number.parseInt(searchParams.get("days") || "7");

  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0].replace(/-/g, "");
  };

  try {
    const climateData = await fetchNASAClimateData(
      lat,
      lon,
      formatDate(startDate),
      formatDate(endDate)
    );

    const enrichedData = climateData.map((data) => ({
      ...data,
      evapotranspiration: calculateEvapotranspiration(
        data.temperature.avg ?? 0,
        data.humidity ?? 0,
        data.windSpeed ?? 0,
        data.solarRadiation ?? 0
      ),
      gdd: calculateGDD(data.temperature.max ?? 0, data.temperature.min ?? 0),
      opportunities: detectOpportunities(data),
    }));

    return NextResponse.json({
      success: true,
      data: enrichedData,
      location: { latitude: lat, longitude: lon },
    });
  } catch (error) {
    console.error("[v0] Climate API Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch climate data" },
      { status: 500 }
    );
  }
}
