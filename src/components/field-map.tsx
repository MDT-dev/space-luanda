/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Trash2, Check } from "lucide-react"
import { calculatePolygonArea } from "@/lib/soil-analyzer"

interface FieldMapProps {
  onPolygonComplete: (
    coordinates: Array<{ lat: number; lng: number }>,
    center: { latitude: number; longitude: number },
    area: number,
  ) => void
  initialPolygon?: Array<{ lat: number; lng: number }>
  initialCenter?: { latitude: number; longitude: number }
}

export function FieldMap({ onPolygonComplete, initialPolygon, initialCenter }: FieldMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<any>(null)
  const [polygon, setPolygon] = useState<any>(null)
  const [coordinates, setCoordinates] = useState<Array<{ lat: number; lng: number }>>(initialPolygon || [])
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return

    // Dynamically import Leaflet
    import("leaflet").then((L) => {
      // Fix Leaflet default icon issue
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      })

      const center = initialCenter || { latitude: -8.8383, longitude: 13.2344 }
      const mapInstance = L.map(mapRef.current!).setView([center.latitude, center.longitude], 13)

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapInstance)

      setMap(mapInstance)

      // If there's an initial polygon, draw it
      if (initialPolygon && initialPolygon.length > 0) {
        const polygonInstance = L.polygon(
          initialPolygon.map((coord) => [coord.lat, coord.lng]),
          {
            color: "#22c55e",
            fillColor: "#22c55e",
            fillOpacity: 0.3,
          },
        ).addTo(mapInstance)
        setPolygon(polygonInstance)
        mapInstance.fitBounds(polygonInstance.getBounds())
      }

      return () => {
        mapInstance.remove()
      }
    })
  }, [initialCenter, initialPolygon])

  const startDrawing = () => {
    if (!map) return
    setIsDrawing(true)
    setCoordinates([])

    // Remove existing polygon
    if (polygon) {
      map.removeLayer(polygon)
      setPolygon(null)
    }

    import("leaflet").then((L) => {
      const tempMarkers: any[] = []

      const clickHandler = (e: any) => {
        const newCoords = [...coordinates, { lat: e.latlng.lat, lng: e.latlng.lng }]
        setCoordinates(newCoords)

        // Add marker
        const marker = L.marker([e.latlng.lat, e.latlng.lng]).addTo(map)
        tempMarkers.push(marker)

        // Draw lines between points
        if (newCoords.length > 1) {
          L.polyline(
            newCoords.map((c) => [c.lat, c.lng]),
            { color: "#22c55e" },
          ).addTo(map)
        }
      }

      map.on("click", clickHandler)

      // Store handler for cleanup
      ;(map as any)._drawingHandler = clickHandler
      ;(map as any)._tempMarkers = tempMarkers
    })
  }

  const finishDrawing = () => {
    if (!map || coordinates.length < 3) {
      alert("Desenhe pelo menos 3 pontos para criar um campo")
      return
    }

    import("leaflet").then((L) => {
      // Remove click handler
      if ((map as any)._drawingHandler) {
        map.off("click", (map as any)._drawingHandler)
      }

      // Remove temporary markers
      if ((map as any)._tempMarkers) {
        ;(map as any)._tempMarkers.forEach((marker: any) => map.removeLayer(marker))
      }

      // Create final polygon
      const polygonInstance = L.polygon(
        coordinates.map((coord) => [coord.lat, coord.lng]),
        {
          color: "#22c55e",
          fillColor: "#22c55e",
          fillOpacity: 0.3,
        },
      ).addTo(map)

      setPolygon(polygonInstance)
      setIsDrawing(false)

      // Calculate center and area
      const bounds = polygonInstance.getBounds()
      const center = bounds.getCenter()
      const area = calculatePolygonArea(coordinates)

      onPolygonComplete(coordinates, { latitude: center.lat, longitude: center.lng }, area)
    })
  }

  const clearDrawing = () => {
    if (!map) return

    // Remove polygon
    if (polygon) {
      map.removeLayer(polygon)
      setPolygon(null)
    }

    // Remove click handler
    if ((map as any)._drawingHandler) {
      map.off("click", (map as any)._drawingHandler)
    }

    // Remove temporary markers
    if ((map as any)._tempMarkers) {
      ;(map as any)._tempMarkers.forEach((marker: any) => map.removeLayer(marker))
    }

    setCoordinates([])
    setIsDrawing(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Delimitar Campo no Mapa</CardTitle>
        <CardDescription>Clique no mapa para marcar os limites do seu campo. Mínimo 3 pontos.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <div ref={mapRef} className="h-[400px] w-full rounded-lg border border-border" />

        <div className="flex gap-2">
          {!isDrawing && !polygon && (
            <Button onClick={startDrawing} className="flex-1">
              <MapPin className="h-4 w-4 mr-2" />
              Começar a Desenhar
            </Button>
          )}

          {isDrawing && (
            <>
              <Button onClick={finishDrawing} className="flex-1">
                <Check className="h-4 w-4 mr-2" />
                Concluir ({coordinates.length} pontos)
              </Button>
              <Button onClick={clearDrawing} variant="outline">
                <Trash2 className="h-4 w-4 mr-2" />
                Limpar
              </Button>
            </>
          )}

          {polygon && !isDrawing && (
            <Button onClick={clearDrawing} variant="outline" className="flex-1 bg-transparent">
              <Trash2 className="h-4 w-4 mr-2" />
              Redesenhar Campo
            </Button>
          )}
        </div>

        {coordinates.length > 0 && (
          <div className="text-sm text-muted-foreground">
            Área estimada: {calculatePolygonArea(coordinates).toFixed(2)} hectares
          </div>
        )}
      </CardContent>
    </Card>
  )
}
