import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local";
import { LanguageProvider } from "@/lib/i18n/context"
import "./globals.css"
import { Suspense } from "react"


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "NASA Space Agro - Inteligência Climática para Agricultores",
  description: "Dashboard agroclimático inteligente usando dados da NASA POWER para agricultores angolanos",
}



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`font-sans ${geistSans.variable} ${geistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <LanguageProvider>{children}</LanguageProvider>
        </Suspense>
      </body>
    </html>
  )
}
