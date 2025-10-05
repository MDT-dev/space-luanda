/* eslint-disable @typescript-eslint/no-unused-vars */
import type { ClimateData } from "./nasa-api"

export interface Opportunity {
  type: "planting" | "irrigation" | "harvest" | "pest-control" | "fertilization"
  titleKey: string
  descriptionKey: string
  priority: "high" | "medium" | "low"
  icon: string
}

export function detectOpportunities(climateData: ClimateData, soilType?: string, currentCrop?: string): Opportunity[] {
  const opportunities: Opportunity[] = []
  const { temperature, precipitation, humidity, windSpeed } = climateData

  // Heavy rain opportunity
  if ((precipitation ??0 )> 20) {
    opportunities.push({
      type: "planting",
      titleKey: "heavyRain",
      descriptionKey: "heavyRainDesc",
      priority: "high",
      icon: "cloud-rain",
    })
  }

  // Light rain opportunity
  if ((precipitation??0 ) > 5 &&( precipitation??0 ) <= 20) {
    opportunities.push({
      type: "irrigation",
      titleKey: "moderateRain",
      descriptionKey: "moderateRainDesc",
      priority: "medium",
      icon: "droplets",
    })
  }

  // Hot weather opportunity
  if ((temperature.max ??0) > 32) {
    opportunities.push({
      type: "harvest",
      titleKey: "intenseHeat",
      descriptionKey: "intenseHeatDesc",
      priority: "medium",
      icon: "sun",
    })
  }

  // Strong wind opportunity
  if ((windSpeed ??0) > 5) {
    opportunities.push({
      type: "pest-control",
      titleKey: "strongWind",
      descriptionKey: "strongWindDesc",
      priority: "high",
      icon: "wind",
    })
  }

  // Optimal temperature for planting
  if ((temperature.avg??0)  >= 20 && (temperature.avg??0)  <= 28 && (precipitation ??0 )> 0) {
    opportunities.push({
      type: "planting",
      titleKey: "idealTemp",
      descriptionKey: "idealTempDesc",
      priority: "high",
      icon: "sprout",
    })
  }

  // High humidity - fungus risk
  if ((humidity??0 ) > 80 &&( temperature.avg ??0) > 20) {
    opportunities.push({
      type: "pest-control",
      titleKey: "highHumidity",
      descriptionKey: "highHumidityDesc",
      priority: "medium",
      icon: "alert-triangle",
    })
  }

  return opportunities
}
