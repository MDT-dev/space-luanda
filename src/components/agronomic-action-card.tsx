"use client"

import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/i18n/context"
import type { AgronomicAction } from "@/lib/farm-data"

interface AgronomicActionCardProps {
  action: AgronomicAction
}

export function AgronomicActionCard({ action }: AgronomicActionCardProps) {
  const { t } = useLanguage()

  const priorityColors = {
    high: "bg-red-500/10 text-red-700 border-red-500/20",
    medium: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    low: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  }

  const priorityLabels = {
    high: t.implementNow,
    medium: t.planThisWeek,
    low: t.monitor,
  }

  return (
    <Card className="border-earth-200 hover:border-earth-300 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <span className="text-2xl">{action.icon}</span>
            <div className="space-y-1 flex-1">
              <CardTitle className="text-base font-semibold text-earth-900">{action.title}</CardTitle>
              <p className="text-sm text-earth-600 leading-relaxed">{action.description}</p>
            </div>
          </div>
          <Badge variant="outline" className={`${priorityColors[action.priority]} font-medium shrink-0`}>
            {priorityLabels[action.priority]}
          </Badge>
        </div>
      </CardHeader>
    </Card>
  )
}
