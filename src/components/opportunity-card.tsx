"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CloudRain, Droplets, Sun, Wind, Sprout, AlertTriangle } from "lucide-react"
import type { Opportunity } from "@/lib/opportunity-detector"
import { useLanguage } from "@/lib/i18n/context"

const iconMap = {
  "cloud-rain": CloudRain,
  droplets: Droplets,
  sun: Sun,
  wind: Wind,
  sprout: Sprout,
  "alert-triangle": AlertTriangle,
}

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const { t } = useLanguage()
  const Icon = iconMap[opportunity.icon as keyof typeof iconMap] || Sprout

  const title = t[opportunity.titleKey as keyof typeof t] as string
  const description = t[opportunity.descriptionKey as keyof typeof t] as string

  const priorityColors = {
    high: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
    medium: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
    low: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
  }

  const priorityLabels = {
    high: t.priorityHigh,
    medium: t.priorityMedium,
    low: t.priorityLow,
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <CardTitle className="text-base leading-tight">{title}</CardTitle>
          </div>
          <Badge variant="outline" className={priorityColors[opportunity.priority]}>
            {priorityLabels[opportunity.priority]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
