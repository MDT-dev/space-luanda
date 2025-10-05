"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CloudRain, Thermometer, AlertTriangle, Sprout, CheckCircle2 } from "lucide-react"
import type { MonthData } from "@/lib/calendar-data"
import { useLanguage, type Language } from "@/lib/i18n/context"
import { cn } from "@/lib/utils"

interface MonthCardProps {
  data: MonthData
  isCurrentMonth?: boolean
}

const activityIcons = {
  planting: Sprout,
  harvesting: CheckCircle2,
  soilPreparation: Sprout,
  pestControl: AlertTriangle,
  irrigation: CloudRain,
  fertilization: Sprout,
  pruning: Sprout,
  monitoring: AlertTriangle,
}

const activityColors = {
  planting: "text-green-600 dark:text-green-400",
  harvesting: "text-amber-600 dark:text-amber-400",
  soilPreparation: "text-brown-600 dark:text-brown-400",
  pestControl: "text-red-600 dark:text-red-400",
  irrigation: "text-blue-600 dark:text-blue-400",
  fertilization: "text-purple-600 dark:text-purple-400",
  pruning: "text-orange-600 dark:text-orange-400",
  monitoring: "text-gray-600 dark:text-gray-400",
}

export function MonthCard({ data, isCurrentMonth }: MonthCardProps) {
  const { t, language } = useLanguage()

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-500/10 text-green-700 dark:text-green-400"
      case "medium":
        return "bg-amber-500/10 text-amber-700 dark:text-amber-400"
      case "high":
        return "bg-red-500/10 text-red-700 dark:text-red-400"
      default:
        return "bg-gray-500/10 text-gray-700 dark:text-gray-400"
    }
  }

  const getRiskLabel = (risk: string) => {
    switch (risk) {
      case "low":
        return t.riskLow
      case "medium":
        return t.riskMedium
      case "high":
        return t.riskHigh
      default:
        return risk
    }
  }

  const getActivityTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      planting: t.planting,
      harvesting: t.harvesting,
      soilPreparation: t.soilPreparation,
      pestControl: t.pestControl,
      irrigation: t.irrigation,
      fertilization: t.fertilization,
      pruning: t.pruning,
      monitoring: t.monitoring,
    }
    return labels[type] || type
  }

  const monthNames = [
    t.january,
    t.february,
    t.march,
    t.april,
    t.may,
    t.june,
    t.july,
    t.august,
    t.september,
    t.october,
    t.november,
    t.december,
  ]

  return (
    <Card className={cn("p-6 hover:shadow-lg transition-shadow", isCurrentMonth && "ring-2 ring-primary shadow-lg")}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              {monthNames[data.month - 1]}
              {isCurrentMonth && (
                <Badge variant="default" className="ml-2">
                  {t.currentMonth}
                </Badge>
              )}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">{t.climateProjection}</p>
          </div>
          <Badge className={getRiskColor(data.climateProjection.riskLevel)}>
            {getRiskLabel(data.climateProjection.riskLevel)}
          </Badge>
        </div>

        {/* Climate Data */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-500/10">
            <CloudRain className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-xs text-muted-foreground">{t.expectedRainfall}</p>
              <p className="text-sm font-semibold text-foreground">{data.climateProjection.rainfall} mm</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-orange-500/10">
            <Thermometer className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            <div>
              <p className="text-xs text-muted-foreground">{t.avgTemperature}</p>
              <p className="text-sm font-semibold text-foreground">{data.climateProjection.temperature}°C</p>
            </div>
          </div>
        </div>

        {/* Recommended Crops */}
        <div>
          <p className="text-sm font-medium text-foreground mb-2">{t.recommendedCrops}</p>
          <div className="flex flex-wrap gap-2">
            {data.recommendedCrops.map((crop) => (
              <Badge key={crop} variant="secondary" className="text-xs">
                {crop}
              </Badge>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div>
          <p className="text-sm font-medium text-foreground mb-3">{t.activities}</p>
          <div className="space-y-2">
            {data.activities.map((activity) => {
              const Icon = activityIcons[activity.type]
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <Icon className={cn("h-4 w-4 mt-0.5 flex-shrink-0", activityColors[activity.type])} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs font-medium text-muted-foreground">{getActivityTypeLabel(activity.type)}</p>
                      <Badge variant={activity.priority === "high" ? "destructive" : "secondary"} className="text-xs">
                        {activity.priority === "high"
                          ? t.priorityHigh
                          : activity.priority === "medium"
                            ? t.priorityMedium
                            : t.priorityLow}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground">{activity.description[language as Language]}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Card>
  )
}
