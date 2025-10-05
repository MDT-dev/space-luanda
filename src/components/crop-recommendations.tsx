import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sprout, Droplets, Calendar, Clock } from "lucide-react"
import type { CropRecommendation } from "@/lib/types"

interface CropRecommendationsProps {
  recommendations: CropRecommendation[]
}

const suitabilityColors = {
  excelente: "bg-primary text-primary-foreground",
  bom: "bg-secondary text-secondary-foreground",
  moderado: "bg-accent text-accent-foreground",
  inadequado: "bg-muted text-muted-foreground",
}

const waterRequirementColors = {
  baixo: "text-chart-5",
  medio: "text-chart-3",
  alto: "text-chart-1",
}

export function CropRecommendations({ recommendations }: CropRecommendationsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Recomendações de Culturas</h3>
        <p className="text-sm text-muted-foreground">Baseado no solo, clima e sistema de irrigação do seu campo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec) => (
          <Card key={rec.crop}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{rec.crop}</CardTitle>
                </div>
                <Badge className={suitabilityColors[rec.suitability]}>
                  {rec.suitability.charAt(0).toUpperCase() + rec.suitability.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{rec.reason}</p>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Droplets className={`h-4 w-4 ${waterRequirementColors[rec.waterRequirement]}`} />
                  <span className="text-muted-foreground">Água:</span>
                  <span className="font-medium capitalize">{rec.waterRequirement}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Duração:</span>
                  <span className="font-medium">{rec.growthDuration}</span>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Melhor época:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {rec.bestPlantingMonths.map((month) => (
                        <Badge key={month} variant="outline" className="text-xs">
                          {month}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
