"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface HolographicOverlayProps {
  children: React.ReactNode
  className?: string
  intensity?: "low" | "medium" | "high"
}

export function HolographicOverlay({ children, className = "", intensity = "medium" }: HolographicOverlayProps) {
  const [scanLine, setScanLine] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const intensitySettings = {
    low: { opacity: 0.1, blur: 0.5 },
    medium: { opacity: 0.2, blur: 1 },
    high: { opacity: 0.3, blur: 1.5 },
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {children}

      {/* Holographic Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,${intensitySettings[intensity].opacity}) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,${intensitySettings[intensity].opacity}) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
          filter: `blur(${intensitySettings[intensity].blur}px)`,
        }}
      />

      {/* Scanning Line */}
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none"
        style={{ top: `${scanLine}%` }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
      />

      {/* Digital Noise */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Corner Brackets */}
      <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-cyan-400 pointer-events-none" />
      <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-cyan-400 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-cyan-400 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-cyan-400 pointer-events-none" />
    </div>
  )
}
