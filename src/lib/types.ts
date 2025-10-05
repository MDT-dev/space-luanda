export interface Field {
  id: string
  name: string
  location: {
    latitude: number
    longitude: number
  }
  polygon?: Array<{ lat: number; lng: number }>
  area: number // in hectares
  soilType: "arenoso" | "argiloso" | "humoso" | "calcario" | "misto"
  soilQuality?: {
    texture: string
    drainage: "excelente" | "boa" | "moderada" | "pobre"
    fertility: "alta" | "media" | "baixa"
    ph: number
  }
  currentCrop?: string
  plantingDate?: string
  irrigationType: "gotejamento" | "aspersao" | "inundacao" | "nenhum"
  createdAt: string
}

export interface CropRecommendation {
  crop: string
  suitability: "excelente" | "bom" | "moderado" | "inadequado"
  reason: string
  bestPlantingMonths: string[]
  waterRequirement: "baixo" | "medio" | "alto"
  growthDuration: string
}
