import type { Field } from "./types"

// Soil quality estimation based on location and climate data
export function estimateSoilQuality(latitude: number, longitude: number): Field["soilQuality"] {
  // Angola soil regions approximation
  // Northern regions (Cabinda, Zaire, Uíge): More humid, better drainage
  // Central plateau (Huambo, Bié): Fertile red soils
  // Coastal regions: Sandy soils
  // Southern regions (Cunene, Cuando Cubango): Arid, lower fertility

  const isNorthern = latitude > -6
  const isCentral = latitude >= -13 && latitude <= -6
  const isCoastal = longitude < 14
  const isSouthern = latitude < -13

  let texture = "Misto"
  let drainage: "excelente" | "boa" | "moderada" | "pobre" = "moderada"
  let fertility: "alta" | "media" | "baixa" = "media"
  let ph = 6.5

  if (isNorthern) {
    texture = "Argiloso com matéria orgânica"
    drainage = "boa"
    fertility = "alta"
    ph = 6.0
  } else if (isCentral) {
    texture = "Latossolo vermelho"
    drainage = "boa"
    fertility = "alta"
    ph = 6.2
  } else if (isCoastal) {
    texture = "Arenoso"
    drainage = "excelente"
    fertility = "baixa"
    ph = 7.0
  } else if (isSouthern) {
    texture = "Arenoso-argiloso"
    drainage = "moderada"
    fertility = "baixa"
    ph = 7.5
  }

  return {
    texture,
    drainage,
    fertility,
    ph,
  }
}

// Calculate area from polygon coordinates using Shoelace formula
export function calculatePolygonArea(coordinates: Array<{ lat: number; lng: number }>): number {
  if (coordinates.length < 3) return 0

  // Convert to radians and calculate area in square meters
  const R = 6371000 // Earth's radius in meters

  let area = 0
  const n = coordinates.length

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const lat1 = (coordinates[i].lat * Math.PI) / 180
    const lat2 = (coordinates[j].lat * Math.PI) / 180
    const lng1 = (coordinates[i].lng * Math.PI) / 180
    const lng2 = (coordinates[j].lng * Math.PI) / 180

    area += (lng2 - lng1) * (2 + Math.sin(lat1) + Math.sin(lat2))
  }

  area = Math.abs((area * R * R) / 2)

  // Convert square meters to hectares
  return area / 10000
}
