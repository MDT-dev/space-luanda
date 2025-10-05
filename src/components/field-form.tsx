"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FieldMap } from "@/components/field-map"
import { estimateSoilQuality } from "@/lib/soil-analyzer"
import type { Field } from "@/lib/types"

interface FieldFormProps {
  onSubmit: (field: Field) => void
  onCancel: () => void
  initialField?: Field
}

export function FieldForm({ onSubmit, onCancel, initialField }: FieldFormProps) {
  const [formData, setFormData] = useState<Partial<Field>>(
    initialField || {
      name: "",
      location: { latitude: -8.8383, longitude: 13.2344 },
      area: 0,
      soilType: "misto",
      irrigationType: "nenhum",
    },
  )
  const [useMap, setUseMap] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const field: Field = {
      id: initialField?.id || crypto.randomUUID(),
      name: formData.name || "",
      location: formData.location || { latitude: -8.8383, longitude: 13.2344 },
      polygon: formData.polygon,
      area: formData.area || 0,
      soilType: formData.soilType || "misto",
      soilQuality: formData.soilQuality,
      currentCrop: formData.currentCrop,
      plantingDate: formData.plantingDate,
      irrigationType: formData.irrigationType || "nenhum",
      createdAt: initialField?.createdAt || new Date().toISOString(),
    }

    onSubmit(field)
  }

  const handlePolygonComplete = (
    coordinates: Array<{ lat: number; lng: number }>,
    center: { latitude: number; longitude: number },
    area: number,
  ) => {
    const soilQuality = estimateSoilQuality(center.latitude, center.longitude)

    setFormData({
      ...formData,
      polygon: coordinates,
      location: center,
      area: Number.parseFloat(area.toFixed(2)),
      soilQuality,
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialField ? "Editar Campo" : "Registrar Novo Campo"}</CardTitle>
        <CardDescription>
          Adicione informações sobre seu campo para receber recomendações personalizadas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Tabs defaultValue={useMap ? "map" : "manual"} onValueChange={(v) => setUseMap(v === "map")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="map">Desenhar no Mapa</TabsTrigger>
              <TabsTrigger value="manual">Entrada Manual</TabsTrigger>
            </TabsList>

            <TabsContent value="map" className="space-y-4">
              <FieldMap
                onPolygonComplete={handlePolygonComplete}
                initialPolygon={formData.polygon}
                initialCenter={formData.location}
              />

              {formData.soilQuality && (
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-base">Análise Automática do Solo</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Textura:</span>
                      <span className="font-medium">{formData.soilQuality.texture}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Drenagem:</span>
                      <span className="font-medium capitalize">{formData.soilQuality.drainage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fertilidade:</span>
                      <span className="font-medium capitalize">{formData.soilQuality.fertility}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">pH Estimado:</span>
                      <span className="font-medium">{formData.soilQuality.ph}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="manual" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="0.0001"
                    placeholder="-8.8383"
                    value={formData.location?.latitude}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: { ...formData.location!, latitude: Number.parseFloat(e.target.value) },
                      })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="0.0001"
                    placeholder="13.2344"
                    value={formData.location?.longitude}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: { ...formData.location!, longitude: Number.parseFloat(e.target.value) },
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="area">Área (hectares)</Label>
                <Input
                  id="area"
                  type="number"
                  step="0.1"
                  placeholder="5.0"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: Number.parseFloat(e.target.value) })}
                  required
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="name">Nome do Campo</Label>
            <Input
              id="name"
              placeholder="Ex: Campo Norte"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {useMap && formData?.area > 0 && (
            <div className="space-y-2">
              <Label>Área Calculada</Label>
              <div className="text-2xl font-bold text-primary">{formData.area} hectares</div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="soilType">Tipo de Solo</Label>
            <Select
              value={formData.soilType}
              onValueChange={(value) => setFormData({ ...formData, soilType: value as Field["soilType"] })}
            >
              <SelectTrigger id="soilType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arenoso">Arenoso</SelectItem>
                <SelectItem value="argiloso">Argiloso</SelectItem>
                <SelectItem value="humoso">Humoso</SelectItem>
                <SelectItem value="calcario">Calcário</SelectItem>
                <SelectItem value="misto">Misto</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="irrigationType">Sistema de Irrigação</Label>
            <Select
              value={formData.irrigationType}
              onValueChange={(value) => setFormData({ ...formData, irrigationType: value as Field["irrigationType"] })}
            >
              <SelectTrigger id="irrigationType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nenhum">Nenhum</SelectItem>
                <SelectItem value="gotejamento">Gotejamento</SelectItem>
                <SelectItem value="aspersao">Aspersão</SelectItem>
                <SelectItem value="inundacao">Inundação</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="currentCrop">Cultura Atual (opcional)</Label>
            <Input
              id="currentCrop"
              placeholder="Ex: Milho"
              value={formData.currentCrop || ""}
              onChange={(e) => setFormData({ ...formData, currentCrop: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plantingDate">Data de Plantio (opcional)</Label>
            <Input
              id="plantingDate"
              type="date"
              value={formData.plantingDate || ""}
              onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              {initialField ? "Atualizar Campo" : "Registrar Campo"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
