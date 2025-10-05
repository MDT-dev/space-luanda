"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { FieldForm } from "@/components/field-form"
import { FieldCard } from "@/components/field-card"
import { CropRecommendations } from "@/components/crop-recommendations"
import { Plus, ArrowLeft, Sprout } from "lucide-react"
import { getFields, saveField, deleteField } from "@/lib/field-storage"
import { getCropRecommendations } from "@/lib/crop-recommendations"
import type { Field } from "@/lib/types"

export default function FieldsPage() {
  const [fields, setFields] = useState<Field[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingField, setEditingField] = useState<Field | undefined>()
  const [selectedField, setSelectedField] = useState<Field | undefined>()

  useEffect(() => {
    setFields(getFields())
  }, [])

  const handleSaveField = (field: Field) => {
    saveField(field)
    setFields(getFields())
    setShowForm(false)
    setEditingField(undefined)
  }

  const handleDeleteField = (fieldId: string) => {
    if (confirm("Tem certeza que deseja excluir este campo?")) {
      deleteField(fieldId)
      setFields(getFields())
      if (selectedField?.id === fieldId) {
        setSelectedField(undefined)
      }
    }
  }

  const handleEditField = (field: Field) => {
    setEditingField(field)
    setShowForm(true)
    setSelectedField(undefined)
  }

  const handleViewDetails = (field: Field) => {
    setSelectedField(field)
    setShowForm(false)
  }

  if (showForm) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <Button
              variant="ghost"
              onClick={() => {
                setShowForm(false)
                setEditingField(undefined)
              }}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8 max-w-2xl">
          <FieldForm
            onSubmit={handleSaveField}
            onCancel={() => {
              setShowForm(false)
              setEditingField(undefined)
            }}
            initialField={editingField}
          />
        </main>
      </div>
    )
  }

  if (selectedField) {
    const recommendations = getCropRecommendations(selectedField)

    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <Button variant="ghost" onClick={() => setSelectedField(undefined)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar aos Campos
            </Button>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">{selectedField.name}</h1>
            <p className="text-muted-foreground">
              {selectedField.area} hectares • Solo {selectedField.soilType}
            </p>
          </div>
          <CropRecommendations recommendations={recommendations} />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Sprout className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Meus Campos</h1>
                <p className="text-sm text-muted-foreground">Gerencie seus campos e culturas</p>
              </div>
            </div>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Campo
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {fields.length === 0 ? (
          <div className="text-center py-16">
            <div className="p-4 rounded-full bg-muted/50 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Sprout className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Nenhum campo registrado</h2>
            <p className="text-muted-foreground mb-6">
              Comece registrando seu primeiro campo para receber recomendações
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Registrar Primeiro Campo
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fields.map((field) => (
              <FieldCard
                key={field.id}
                field={field}
                onEdit={handleEditField}
                onDelete={handleDeleteField}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
