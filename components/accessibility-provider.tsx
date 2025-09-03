"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface AccessibilitySettings {
  reducedMotion: boolean
  highContrast: boolean
  fontSize: "normal" | "large" | "larger"
  focusVisible: boolean
}

interface AccessibilityContextType {
  settings: AccessibilitySettings
  updateSettings: (settings: Partial<AccessibilitySettings>) => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    reducedMotion: false,
    highContrast: false,
    fontSize: "normal",
    focusVisible: true,
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const contrastQuery = window.matchMedia("(prefers-contrast: high)")

    setSettings((prev) => ({
      ...prev,
      reducedMotion: mediaQuery.matches,
      highContrast: contrastQuery.matches,
    }))

    // Listen for changes
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setSettings((prev) => ({ ...prev, reducedMotion: e.matches }))
    }

    const handleContrastChange = (e: MediaQueryListEvent) => {
      setSettings((prev) => ({ ...prev, highContrast: e.matches }))
    }

    mediaQuery.addEventListener("change", handleMotionChange)
    contrastQuery.addEventListener("change", handleContrastChange)

    // Load saved preferences
    const saved = localStorage.getItem("accessibility-settings")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSettings((prev) => ({ ...prev, ...parsed }))
      } catch (error) {
        console.warn("Failed to parse accessibility settings:", error)
      }
    }

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange)
      contrastQuery.removeEventListener("change", handleContrastChange)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement

    // Apply reduced motion
    if (settings.reducedMotion) {
      root.style.setProperty("--animation-duration", "0.01ms")
      root.classList.add("reduce-motion")
    } else {
      root.style.removeProperty("--animation-duration")
      root.classList.remove("reduce-motion")
    }

    // Apply high contrast
    if (settings.highContrast) {
      root.classList.add("high-contrast")
    } else {
      root.classList.remove("high-contrast")
    }

    // Apply font size
    root.classList.remove("font-large", "font-larger")
    if (settings.fontSize !== "normal") {
      root.classList.add(`font-${settings.fontSize}`)
    }

    // Apply focus visibility
    if (settings.focusVisible) {
      root.classList.add("focus-visible")
    } else {
      root.classList.remove("focus-visible")
    }

    // Save to localStorage
    localStorage.setItem("accessibility-settings", JSON.stringify(settings))
  }, [settings])

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }))
  }

  return <AccessibilityContext.Provider value={{ settings, updateSettings }}>{children}</AccessibilityContext.Provider>
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider")
  }
  return context
}
