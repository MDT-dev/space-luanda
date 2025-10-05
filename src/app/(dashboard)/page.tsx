"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { ClimateCard } from "@/components/climate-card"
import { OpportunityCard } from "@/components/opportunity-card"
import { ClimateChart } from "@/components/climate-chart"
import { Satellite, Calendar } from "lucide-react"
import { useLanguage } from "@/lib/i18n/context"
import type { Opportunity } from "@/lib/opportunity-detector"

interface ClimateDataPoint {
  date: string
  temperature: {
    max: number
    min: number
    avg: number
  }
  precipitation: number
  humidity: number
  windSpeed: number
  solarRadiation: number
  evapotranspiration: number
  gdd: number
  opportunities: Opportunity[]
}

export default function DashboardPage() {
  const [climateData, setClimateData] = useState<ClimateDataPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [location] = useState({ lat: -8.8383, lon: 13.2344, name: "Luanda, Angola" })
  const { t } = useLanguage()

  useEffect(() => {
    async function loadClimateData() {
      try {
        const response = await fetch(`/api/climate?lat=${location.lat}&lon=${location.lon}&days=7`)
        const result = await response.json()

        if (result.success) {
          setClimateData(result.data)
        }
      } catch (error) {
        console.error("[v0] Failed to load climate data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadClimateData()
  }, [location])

  const todayData = climateData[climateData.length - 1]
  const todayOpportunities = todayData?.opportunities || []

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center space-y-4">
          <Satellite className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-white">{t.loadingClimate}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Today's Overview */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">{t.todayClimate}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{new Date().toLocaleDateString("pt-PT", { dateStyle: "long" })}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <ClimateCard
              title={t.temperature}
              value={todayData?.temperature?.avg?.toFixed(1) || 33}
              unit="°C"
              icon="temperature"
            />
            <ClimateCard
              title={t.precipitation}
              value={todayData?.precipitation?.toFixed(1) || 44.3}
              unit="mm"
              icon="rain"
            />
            <ClimateCard title={t.humidity} value={todayData?.humidity?.toFixed(0) || 34.5} unit="%" icon="humidity" />
            <ClimateCard title={t.wind} value={todayData?.windSpeed?.toFixed(1) || 36.5} unit="m/s" icon="wind" />
            <ClimateCard
              title={t.evapotranspiration}
              value={todayData?.evapotranspiration?.toFixed(1) || 23.2}
              unit="mm"
              icon="sun"
            />
          </div>
        </section>

        {/* Opportunities */}
        <section>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-2">{t.todayOpportunities}</h2>
            <p className="text-muted-foreground">{t.transformClimate}</p>
          </div>

          {todayOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayOpportunities.map((opportunity, index) => (
                <OpportunityCard key={index} opportunity={opportunity} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <p className="text-muted-foreground">{t.noOpportunities}</p>
            </div>
          )}
        </section>

        {/* Historical Charts */}
        <section>
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-2">{t.history7days}</h2>
            <p className="text-muted-foreground">{t.nasaData}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ClimateChart
              data={climateData.map((d) => ({ date: d.date, value: d.temperature.avg }))}
              title={t.temperature}
              color="hsl(var(--chart-1))"
              unit="°C"
            />
            <ClimateChart
              data={climateData.map((d) => ({ date: d.date, value: d.precipitation }))}
              title={t.precipitation}
              color="hsl(var(--chart-2))"
              unit="mm"
            />
            <ClimateChart
              data={climateData.map((d) => ({ date: d.date, value: d.humidity }))}
              title={t.humidity}
              color="hsl(var(--chart-3))"
              unit="%"
            />
            <ClimateChart
              data={climateData.map((d) => ({ date: d.date, value: d.evapotranspiration }))}
              title={t.evapotranspiration}
              color="hsl(var(--chart-4))"
              unit="mm"
            />
          </div>
        </section>

        {/* Footer Info */}
        <section className="text-center py-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            {t.dataProvidedBy} • {t.developedFor}
          </p>
        </section>
      </main>
    </div>
  )
}
