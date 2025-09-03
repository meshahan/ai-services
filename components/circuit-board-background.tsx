"use client"

import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function CircuitBoardBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || theme !== "dark") return null

  return (
    <div className="fixed inset-0 pointer-events-none opacity-10 z-0">
      <svg className="w-full h-full" viewBox="0 0 1000 1000">
        <defs>
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <g stroke="#00E5FF" strokeWidth="0.5" fill="none">
              {/* Horizontal lines */}
              <line x1="0" y1="20" x2="100" y2="20" />
              <line x1="0" y1="50" x2="100" y2="50" />
              <line x1="0" y1="80" x2="100" y2="80" />

              {/* Vertical lines */}
              <line x1="20" y1="0" x2="20" y2="100" />
              <line x1="50" y1="0" x2="50" y2="100" />
              <line x1="80" y1="0" x2="80" y2="100" />

              {/* Connection nodes */}
              <circle cx="20" cy="20" r="2" fill="#00E5FF" />
              <circle cx="50" cy="20" r="2" fill="#FF00FF" />
              <circle cx="80" cy="20" r="2" fill="#FFD600" />
              <circle cx="20" cy="50" r="2" fill="#FFD600" />
              <circle cx="50" cy="50" r="2" fill="#00E5FF" />
              <circle cx="80" cy="50" r="2" fill="#FF00FF" />
              <circle cx="20" cy="80" r="2" fill="#FF00FF" />
              <circle cx="50" cy="80" r="2" fill="#FFD600" />
              <circle cx="80" cy="80" r="2" fill="#00E5FF" />
            </g>
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#circuit)" />

        {[...Array(8)].map((_, i) => (
          <motion.circle
            key={i}
            r="3"
            fill="#00E5FF"
            cx={100 + i * 120}
            cy={100 + (i % 3) * 300}
            initial={{ opacity: 0 }}
            animate={{
              cx: [100 + i * 120, 900 + i * 120],
              cy: [100 + (i % 3) * 300, 100 + (i % 3) * 300],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  )
}
