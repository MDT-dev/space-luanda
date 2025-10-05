"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Satellite, Sprout, LayoutDashboard, Activity, CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/lib/i18n/context"
import { LanguageSelector } from "./language-selector"
import { ThemeToggle } from "./theme-toggle"

export function Navigation() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const links = [
    { href: "/", label: t.dashboard, icon: LayoutDashboard },
    { href: "/fields", label: t.myFields, icon: Sprout },
    { href: "/monitoring", label: t.farmMonitoring, icon: Activity },
    { href: "/calendar", label: t.calendar, icon: CalendarIcon },
  ]

  return (
    <nav className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Satellite className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">NASA Space Agro</h1>
              <p className="text-xs text-muted-foreground">{t.climateIntelligence}</p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {links.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                )
              })}
            </div>

            <ThemeToggle />
            <LanguageSelector />
          </div>
        </div>
      </div>
    </nav>
  )
}
