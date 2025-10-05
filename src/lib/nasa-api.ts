// NASA POWER API integration for climate data
export interface ClimateData {
  date: string
  temperature: {
    max: number | null
    min: number | null
    avg: number | null
  }
  precipitation: number | null
  humidity: number | null
  windSpeed: number | null
  solarRadiation: number | null
}

export interface NASAResponse {
  properties: {
    parameter: {
      T2M_MAX: Record<string, number>
      T2M_MIN: Record<string, number>
      T2M: Record<string, number>
      PRECTOTCORR: Record<string, number>
      RH2M: Record<string, number>
      WS2M: Record<string, number>
      ALLSKY_SFC_SW_DWN: Record<string, number>
    }
  }
}

// 🧹 Função auxiliar para limpar valores inválidos
function sanitizeValue(value: number): number | null {
  if (value === undefined || value === null) return null
  if (value <= -900 || isNaN(value)) return null
  return value
}

export async function fetchNASAClimateData(
  latitude: number,
  longitude: number,
  startDate: string,
  endDate: string,
): Promise<ClimateData[]> {
  const params = [
    "T2M_MAX",
    "T2M_MIN",
    "T2M",
    "PRECTOTCORR",
    "RH2M",
    "WS2M",
    "ALLSKY_SFC_SW_DWN",
  ].join(",")

  const url = `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=${params}&community=AG&longitude=${longitude}&latitude=${latitude}&start=${startDate}&end=${endDate}&format=JSON`

  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error("Failed to fetch NASA data")

    const data: NASAResponse = await response.json()
    const parameter = data.properties.parameter

    const dates = Object.keys(parameter.T2M_MAX)
    return dates.map((date) => ({
      date,
      temperature: {
        max: sanitizeValue(parameter.T2M_MAX[date]),
        min: sanitizeValue(parameter.T2M_MIN[date]),
        avg: sanitizeValue(parameter.T2M[date]),
      },
      precipitation: sanitizeValue(parameter.PRECTOTCORR[date]),
      humidity: sanitizeValue(parameter.RH2M[date]),
      windSpeed: sanitizeValue(parameter.WS2M[date]),
      solarRadiation: sanitizeValue(parameter.ALLSKY_SFC_SW_DWN[date]),
    }))
  } catch (error) {
    console.error("[NASA] API Error:", error)
    throw error
  }
}

// ☀️ Evapotranspiração (Penman-Monteith simplificado)
export function calculateEvapotranspiration(
  temperature: number,
  humidity: number,
  windSpeed: number,
  solarRadiation: number,
): number {
  // Se algum dado for nulo, retorna 0 pra evitar NaN
  if ([temperature, humidity, windSpeed, solarRadiation].some((v) => v == null)) return 0

  const delta =
    (4098 * (0.6108 * Math.exp((17.27 * temperature) / (temperature + 237.3)))) /
    Math.pow(temperature + 237.3, 2)
  const gamma = 0.665 * 0.001 * 101.3
  const es = 0.6108 * Math.exp((17.27 * temperature) / (temperature + 237.3))
  const ea = (humidity / 100) * es
  const Rn = solarRadiation * 0.0864

  const ET0 =
    (0.408 * delta * Rn + gamma * (900 / (temperature + 273)) * windSpeed * (es - ea)) /
    (delta + gamma * (1 + 0.34 * windSpeed))

  return Math.max(0, ET0)
}

// 🌱 Grau-dia de crescimento (GDD)
export function calculateGDD(tMax: number, tMin: number, baseTemp = 10): number {
  if ([tMax, tMin].some((v) => v == null)) return 0
  const tAvg = (tMax + tMin) / 2
  return Math.max(0, tAvg - baseTemp)
}
