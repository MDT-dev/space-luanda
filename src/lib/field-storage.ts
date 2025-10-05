import type { Field } from "./types"

const STORAGE_KEY = "nasa-agro-fields"

export function getFields(): Field[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export function saveField(field: Field): void {
  const fields = getFields()
  const existingIndex = fields.findIndex((f) => f.id === field.id)

  if (existingIndex >= 0) {
    fields[existingIndex] = field
  } else {
    fields.push(field)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(fields))
}

export function deleteField(fieldId: string): void {
  const fields = getFields().filter((f) => f.id !== fieldId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fields))
}

export function getField(fieldId: string): Field | undefined {
  return getFields().find((f) => f.id === fieldId)
}
