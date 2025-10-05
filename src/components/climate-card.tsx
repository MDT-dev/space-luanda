/* eslint-disable @typescript-eslint/no-unused-vars */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, Droplets, Sun, Wind, Thermometer } from "lucide-react"

interface ClimateCardProps {
  title: string
  value: string | number
  unit: string
  icon: "rain" | "humidity" | "temperature" | "wind" | "sun"
  trend?: "up" | "down" | "stable"
}

const iconMap = {
  rain: Cloud,
  humidity: Droplets,
  temperature: Thermometer,
  wind: Wind,
  sun: Sun,
}

export function ClimateCard({ title, value, unit, icon, trend }: ClimateCardProps) {
  const Icon = iconMap[icon]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {value}
          <span className="text-base font-normal text-muted-foreground ml-1">{unit}</span>
        </div>
      </CardContent>
    </Card>
  )
}
