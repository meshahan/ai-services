"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, X } from "lucide-react"

export function GlobalCtaBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-primary to-secondary p-4 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center space-x-4">
          <p className="text-sm font-medium text-primary-foreground">Ready to build your AI Agent solution?</p>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="bg-background/20 hover:bg-background/30 text-primary-foreground border-primary-foreground/20"
          >
            <Link href="/contact" className="flex items-center">
              Let's build your AI Agent
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(false)}
          className="text-primary-foreground hover:bg-background/20"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      </div>
    </div>
  )
}
