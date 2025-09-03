"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function DigitalGridBackground() {
  const [activeNodes, setActiveNodes] = useState<number[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newNodes = Array.from({ length: 3 }, () => Math.floor(Math.random() * 100))
      setActiveNodes(newNodes)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
      {/* Grid Lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(0,229,255,0.3)" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,229,255,0)" />
            <stop offset="50%" stopColor="rgba(0,229,255,1)" />
            <stop offset="100%" stopColor="rgba(0,229,255,0)" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Animated Grid Pulses */}
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={i}
            x1="0"
            y1={`${20 + i * 20}%`}
            x2="100%"
            y2={`${20 + i * 20}%`}
            stroke="url(#pulseGradient)"
            strokeWidth="1"
            animate={{ pathLength: [0, 1, 0] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.5,
            }}
          />
        ))}
      </svg>

      {/* Floating Data Nodes */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 rounded-full ${activeNodes.includes(i) ? "bg-cyan-400" : "bg-cyan-600"}`}
          style={{
            left: `${(i * 7) % 100}%`,
            top: `${(i * 11) % 100}%`,
          }}
          animate={{
            scale: activeNodes.includes(i) ? [1, 1.5, 1] : 1,
            opacity: activeNodes.includes(i) ? [0.5, 1, 0.5] : 0.3,
          }}
          transition={{ duration: 1 }}
        />
      ))}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full">
        {activeNodes.map(
          (node, i) =>
            activeNodes[i + 1] && (
              <motion.line
                key={`${node}-${activeNodes[i + 1]}`}
                x1={`${(node * 7) % 100}%`}
                y1={`${(node * 11) % 100}%`}
                x2={`${(activeNodes[i + 1] * 7) % 100}%`}
                y2={`${(activeNodes[i + 1] * 11) % 100}%`}
                stroke="rgba(0,229,255,0.6)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
            ),
        )}
      </svg>
    </div>
  )
}
