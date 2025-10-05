"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Droplets, Sprout, Calendar, Trash2, Edit, Map } from "lucide-react"
import type { Field } from "@/lib/types"

interface FieldCardProps {
  field: Field
  onEdit: (field: Field) => void
  onDelete: (fieldId: string) => void
  onViewDetails: (field: Field) => void
}

const soilTypeLabels = {
  arenoso: "Arenoso",
  argiloso: "Argiloso",
  humoso: "Humoso",
  calcario: "Calcário",
  misto: "Misto",
}

const irrigationLabels = {
  nenhum: "Sem irrigação",
  gotejamento: "Gotejamento",
  aspersao: "Aspersão",
  inundacao: "Inundação",
}

export function FieldCard({ field, onEdit, onDelete, onViewDetails }: FieldCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{field.name}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>
                {field.location.latitude.toFixed(4)}, {field.location.longitude.toFixed(4)}
              </span>
              {field.polygon && (
                <Badge variant="outline" className="ml-2">
                  <Map className="h-3 w-3 mr-1" />
                  Delimitado
                </Badge>
              )}
            </div>
          </div>
          <Badge variant="secondary">{field.area} ha</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-primary/10">
              <Sprout className="h-3.5 w-3.5 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Solo</p>
              <p className="font-medium">{soilTypeLabels[field.soilType]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-secondary/10">
              <Droplets className="h-3.5 w-3.5 text-secondary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs">Irrigação</p>
              <p className="font-medium">{irrigationLabels[field.irrigationType]}</p>
            </div>
          </div>
        </div>

        {field.soilQuality && (
          <div className="p-3 bg-muted/50 rounded-lg space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Análise do Solo</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Fertilidade: </span>
                <span className="font-medium capitalize">{field.soilQuality.fertility}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Drenagem: </span>
                <span className="font-medium capitalize">{field.soilQuality.drainage}</span>
              </div>
            </div>
          </div>
        )}

        {field.currentCrop && (
          <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm">
              <span className="text-muted-foreground">Cultura: </span>
              <span className="font-medium">{field.currentCrop}</span>
              {field.plantingDate && (
                <span className="text-muted-foreground ml-2">
                  • {new Date(field.plantingDate).toLocaleDateString("pt-PT")}
                </span>
              )}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button variant="default" size="sm" className="flex-1" onClick={() => onViewDetails(field)}>
            Ver Recomendações
          </Button>
          <Button variant="outline" size="sm" onClick={() => onEdit(field)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => onDelete(field.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
