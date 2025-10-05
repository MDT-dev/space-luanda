/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface FarmMonitoringCardProps {
  title: string
  value: string | number|any
  unit?: string
  status?: "optimal" | "low" | "critical" | "excellent" | "good" | "moderate"
  icon: string
  dataSource: string
  trend?: "up" | "down" | "stable"
}

export function FarmMonitoringCard({ title, value, unit, status, icon, dataSource, trend }: FarmMonitoringCardProps) {
  const statusColors = {
    optimal: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    excellent: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    good: "bg-blue-500/10 text-blue-700 border-blue-500/20",
    moderate: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    low: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    critical: "bg-red-500/10 text-red-700 border-red-500/20",
  }

  const trendIcons = {
    up: "↗",
    down: "↘",
    stable: "→",
  }

  return (
    <Card className="border-earth-200 bg-gradient-to-br from-white to-earth-50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{icon}</span>
            <CardTitle className="text-sm font-medium text-earth-700">{title}</CardTitle>
          </div>
          {trend && <span className="text-lg text-earth-500">{trendIcons[trend]}</span>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-earth-900">
              {typeof value === "number" ? value.toFixed(1) : value}
            </span>
            {unit && <span className="text-sm text-earth-600">{unit}</span>}
          </div>

          <div className="flex items-center justify-between">
            {status && (
              <Badge variant="outline" className={`${statusColors[status]} font-medium`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Badge>
            )}
            <span className="text-xs text-earth-500">{dataSource}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
