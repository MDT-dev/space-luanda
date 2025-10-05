/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/lib/i18n/context"
import { Languages } from "lucide-react"

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Languages className="h-4 w-4 text-muted-foreground" />
      <Select value={language} onValueChange={(value) => setLanguage(value as any)}>
        <SelectTrigger className="w-[140px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="pt">Português</SelectItem>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="kimbundu">Kimbundu</SelectItem>
          <SelectItem value="umbundu">Umbundu</SelectItem>
          <SelectItem value="kikongo">Kikongo</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
