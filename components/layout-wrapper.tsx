import type React from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GlobalCtaBar } from "@/components/global-cta-bar"

interface LayoutWrapperProps {
  children: React.ReactNode
  showCtaBar?: boolean
}

export function LayoutWrapper({ children, showCtaBar = true }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">{children}</main>
      <Footer />
      {showCtaBar && <GlobalCtaBar />}
    </div>
  )
}
