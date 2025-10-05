import type { CropRecommendation, Field } from "./types"
import type { ClimateData } from "./nasa-api"

interface CropDatabase {
  [key: string]: {
    optimalTemp: { min: number; max: number }
    waterRequirement: "baixo" | "medio" | "alto"
    soilPreference: string[]
    growthDuration: string
    bestMonths: string[]
  }
}

const cropDatabase: CropDatabase = {
  Milho: {
    optimalTemp: { min: 20, max: 30 },
    waterRequirement: "medio",
    soilPreference: ["argiloso", "humoso", "misto"],
    growthDuration: "90-120 dias",
    bestMonths: ["Outubro", "Novembro", "Dezembro"],
  },
  Arroz: {
    optimalTemp: { min: 22, max: 32 },
    waterRequirement: "alto",
    soilPreference: ["argiloso", "misto"],
    growthDuration: "120-150 dias",
    bestMonths: ["Setembro", "Outubro", "Novembro"],
  },
  Feijão: {
    optimalTemp: { min: 18, max: 28 },
    waterRequirement: "medio",
    soilPreference: ["humoso", "misto", "arenoso"],
    growthDuration: "60-90 dias",
    bestMonths: ["Outubro", "Novembro", "Março"],
  },
  Mandioca: {
    optimalTemp: { min: 20, max: 35 },
    waterRequirement: "baixo",
    soilPreference: ["arenoso", "misto"],
    growthDuration: "8-12 meses",
    bestMonths: ["Setembro", "Outubro", "Novembro"],
  },
  Tomate: {
    optimalTemp: { min: 18, max: 27 },
    waterRequirement: "medio",
    soilPreference: ["humoso", "misto"],
    growthDuration: "90-120 dias",
    bestMonths: ["Março", "Abril", "Agosto"],
  },
  Batata: {
    optimalTemp: { min: 15, max: 25 },
    waterRequirement: "medio",
    soilPreference: ["humoso", "arenoso", "misto"],
    growthDuration: "90-120 dias",
    bestMonths: ["Abril", "Maio", "Junho"],
  },
}

export function getCropRecommendations(field: Field, climateData?: ClimateData): CropRecommendation[] {
  const recommendations: CropRecommendation[] = []

  for (const [cropName, cropInfo] of Object.entries(cropDatabase)) {
    let suitability: CropRecommendation["suitability"] = "moderado"
    const reasons: string[] = []

    // Check soil compatibility
    const soilMatch = cropInfo.soilPreference.includes(field.soilType)
    if (soilMatch) {
      reasons.push("Solo compatível")
    } else {
      reasons.push("Solo não ideal")
      suitability = "inadequado"
    }

    if (field.soilQuality) {
      // Boost suitability for high fertility soils
      if (field.soilQuality.fertility === "alta" && soilMatch) {
        suitability = "excelente"
        reasons.push("Solo de alta fertilidade")
      }

      // Check drainage requirements
      if (cropInfo.waterRequirement === "alto" && field.soilQuality.drainage === "pobre") {
        reasons.push("Drenagem insuficiente")
        if (suitability === "excelente") suitability = "bom"
      }

      // pH considerations
      if (field.soilQuality.ph < 5.5 || field.soilQuality.ph > 8.0) {
        reasons.push("pH requer correção")
        if (suitability === "excelente") suitability = "bom"
      }
    }

    // Check temperature if climate data available
    if (climateData) {
      const tempInRange =
        climateData.temperature.avg >= cropInfo.optimalTemp.min &&
        climateData.temperature.avg <= cropInfo.optimalTemp.max

      if (tempInRange) {
        reasons.push("Temperatura ideal")
        if (suitability !== "inadequado") suitability = "excelente"
      } else {
        reasons.push("Temperatura fora do ideal")
        if (suitability === "excelente") suitability = "bom"
      }

      // Check water availability
      const hasIrrigation = field.irrigationType !== "nenhum"
      if (cropInfo.waterRequirement === "alto" && !hasIrrigation && climateData.precipitation < 10) {
        reasons.push("Necessita irrigação")
        if (suitability === "excelente") suitability = "bom"
      }
    }

    recommendations.push({
      crop: cropName,
      suitability,
      reason: reasons.join(" • "),
      bestPlantingMonths: cropInfo.bestMonths,
      waterRequirement: cropInfo.waterRequirement,
      growthDuration: cropInfo.growthDuration,
    })
  }

  // Sort by suitability
  const suitabilityOrder = { excelente: 0, bom: 1, moderado: 2, inadequado: 3 }
  return recommendations.sort((a, b) => suitabilityOrder[a.suitability] - suitabilityOrder[b.suitability])
}
