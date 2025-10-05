// Mock data generator for NASA POWER and SMAP satellite data
// Simulates real-time monitoring of a public farm in Huambo, Angola

export interface SoilMoistureData {
  date: string
  surfaceMoisture: number // 0-100%
  rootZoneMoisture: number // 0-100%
  soilTemperature: number // Celsius
}

export interface CropHealthData {
  date: string
  ndvi: number // 0-1 (Normalized Difference Vegetation Index)
  waterStress: number // 0-100%
  nitrogenLevel: number // 0-100%
}

export interface AgronomicAction {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  category: "irrigation" | "fertilization" | "pest-control" | "harvest"
  icon: string
}

// Generate 30 days of soil moisture data (NASA SMAP)
export function generateSoilMoistureData(): SoilMoistureData[] {
  const data: SoilMoistureData[] = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Simulate seasonal variation with some randomness
    const baselineSurface = 45 + Math.sin(i / 10) * 15
    const baselineRoot = 55 + Math.sin(i / 10) * 12

    data.push({
      date: date.toISOString().split("T")[0],
      surfaceMoisture: Math.max(20, Math.min(85, baselineSurface + (Math.random() - 0.5) * 10)),
      rootZoneMoisture: Math.max(30, Math.min(90, baselineRoot + (Math.random() - 0.5) * 8)),
      soilTemperature: 22 + Math.sin(i / 15) * 4 + (Math.random() - 0.5) * 2,
    })
  }

  return data
}

// Generate 30 days of crop health data (NASA satellites + ground sensors)
export function generateCropHealthData(): CropHealthData[] {
  const data: CropHealthData[] = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Simulate crop growth cycle (NDVI increases over time)
    const growthProgress = Math.min(1, (30 - i) / 30)
    const baselineNDVI = 0.3 + growthProgress * 0.5

    data.push({
      date: date.toISOString().split("T")[0],
      ndvi: Math.max(0.2, Math.min(0.9, baselineNDVI + (Math.random() - 0.5) * 0.1)),
      waterStress: Math.max(5, Math.min(45, 25 - growthProgress * 10 + (Math.random() - 0.5) * 15)),
      nitrogenLevel: Math.max(40, Math.min(85, 65 + (Math.random() - 0.5) * 20)),
    })
  }

  return data
}

// Get current farm status
export function getCurrentFarmStatus() {
  const soilData = generateSoilMoistureData()
  const cropData = generateCropHealthData()

  const latestSoil = soilData[soilData.length - 1]
  const latestCrop = cropData[cropData.length - 1]

  return {
    soil: {
      surfaceMoisture: latestSoil.surfaceMoisture,
      rootZoneMoisture: latestSoil.rootZoneMoisture,
      temperature: latestSoil.soilTemperature,
      status: latestSoil.rootZoneMoisture > 60 ? "optimal" : latestSoil.rootZoneMoisture > 40 ? "low" : "critical",
    },
    crop: {
      ndvi: latestCrop.ndvi,
      waterStress: latestCrop.waterStress,
      nitrogenLevel: latestCrop.nitrogenLevel,
      health: latestCrop.ndvi > 0.6 ? "excellent" : latestCrop.ndvi > 0.4 ? "good" : "moderate",
      growthStage: latestCrop.ndvi > 0.7 ? "fruiting" : latestCrop.ndvi > 0.5 ? "flowering" : "vegetative",
    },
    lastUpdate: new Date().toISOString(),
  }
}

// Get agronomic recommendations based on current data
export function getAgronomicActions(): AgronomicAction[] {
  const status = getCurrentFarmStatus()
  const actions: AgronomicAction[] = []

  // Irrigation recommendations
  if (status.soil.status === "critical") {
    actions.push({
      id: "irrigation-urgent",
      title: "Irrigação Urgente Necessária",
      description:
        "Umidade do solo está crítica (< 40%). Iniciar irrigação imediatamente para evitar estresse hídrico severo.",
      priority: "high",
      category: "irrigation",
      icon: "💧",
    })
  } else if (status.soil.status === "low") {
    actions.push({
      id: "irrigation-planned",
      title: "Planejar Irrigação",
      description: "Umidade do solo está baixa. Programar irrigação nos próximos 2-3 dias.",
      priority: "medium",
      category: "irrigation",
      icon: "💧",
    })
  }

  // Fertilization recommendations
  if (status.crop.nitrogenLevel < 50) {
    actions.push({
      id: "fertilization-nitrogen",
      title: "Aplicar Fertilizante Nitrogenado",
      description: "Nível de nitrogênio está baixo. Aplicar ureia ou composto orgânico rico em nitrogênio.",
      priority: "high",
      category: "fertilization",
      icon: "🌱",
    })
  } else if (status.crop.nitrogenLevel < 65) {
    actions.push({
      id: "fertilization-monitor",
      title: "Monitorar Níveis de Nitrogênio",
      description: "Níveis de nitrogênio estão moderados. Continuar monitoramento semanal.",
      priority: "low",
      category: "fertilization",
      icon: "🌱",
    })
  }

  // Water stress management
  if (status.crop.waterStress > 30) {
    actions.push({
      id: "water-stress",
      title: "Reduzir Estresse Hídrico",
      description: "Plantas apresentam sinais de estresse hídrico. Aumentar frequência de irrigação.",
      priority: "high",
      category: "irrigation",
      icon: "🌾",
    })
  }

  // Harvest recommendations
  if (status.crop.growthStage === "fruiting" && status.crop.ndvi > 0.75) {
    actions.push({
      id: "harvest-prepare",
      title: "Preparar para Colheita",
      description:
        "Cultura está em estágio avançado de frutificação. Preparar equipamentos e mão de obra para colheita em 2-3 semanas.",
      priority: "medium",
      category: "harvest",
      icon: "🚜",
    })
  }

  // General monitoring
  actions.push({
    id: "monitoring-routine",
    title: "Inspeção de Rotina",
    description: "Realizar inspeção visual diária para detectar pragas, doenças ou deficiências nutricionais.",
    priority: "low",
    category: "pest-control",
    icon: "👁️",
  })

  return actions
}
