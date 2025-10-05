"use client"

import { useState } from "react"
import { CalendarIcon, TrendingUp } from "lucide-react"
import { useLanguage } from "@/lib/i18n/context"
import { agriculturalCalendar, getCurrentMonth } from "@/lib/calendar-data"
import { MonthCard } from "@/components/month-card"
import { Button } from "@/components/ui/button"

export default function CalendarPage() {
  const { t } = useLanguage()
  const currentMonth = getCurrentMonth()
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)

  const displayMonths = selectedMonth
    ? agriculturalCalendar.filter((m) => m.month === selectedMonth)
    : agriculturalCalendar

  const monthNames = [
    t.january,
    t.february,
    t.march,
    t.april,
    t.may,
    t.june,
    t.july,
    t.august,
    t.september,
    t.october,
    t.november,
    t.december,
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-xl bg-primary/10">
              <CalendarIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{t.agriculturalCalendar}</h1>
              <p className="text-muted-foreground">{t.basedOnProjections}</p>
            </div>
          </div>
        </div>

        {/* Month Filter */}
        <div className="mb-6 flex items-center gap-2 flex-wrap">
          <Button
            variant={selectedMonth === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedMonth(null)}
          >
            {t.yearOverview}
          </Button>
          {monthNames.map((month, index) => (
            <Button
              key={index}
              variant={selectedMonth === index + 1 ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedMonth(index + 1)}
              className={currentMonth === index + 1 ? "ring-2 ring-primary ring-offset-2" : ""}
            >
              {month}
            </Button>
          ))}
        </div>

        {/* Current Month Highlight */}
        {!selectedMonth && (
          <div className="mb-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-bold text-foreground">{t.currentMonth}</h2>
            </div>
            <p className="text-muted-foreground mb-4">{t.upcomingActivities}</p>
            <MonthCard data={agriculturalCalendar[currentMonth - 1]} isCurrentMonth={true} />
          </div>
        )}

        {/* All Months Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayMonths.map((monthData) => (
            <MonthCard
              key={monthData.month}
              data={monthData}
              isCurrentMonth={monthData.month === currentMonth && !selectedMonth}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
