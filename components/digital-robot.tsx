"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface DigitalRobotProps {
  size?: "sm" | "md" | "lg"
  className?: string
  animated?: boolean
}

export function DigitalRobot({ size = "md", className = "", animated = true }: DigitalRobotProps) {
  const [glitchActive, setGlitchActive] = useState(false)

  useEffect(() => {
    if (!animated) return

    const interval = setInterval(
      () => {
        setGlitchActive(true)
        setTimeout(() => setGlitchActive(false), 200)
      },
      3000 + Math.random() * 2000,
    )

    return () => clearInterval(interval)
  }, [animated])

  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
  }

  return (
    <motion.div
      className={`${sizeClasses[size]} ${className} relative`}
      animate={
        animated
          ? {
              y: [0, -5, 0],
              rotateY: [0, 5, 0, -5, 0],
            }
          : {}
      }
      transition={{
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full transition-all duration-200 ${
          glitchActive ? "filter hue-rotate-180 saturate-150" : ""
        }`}
        fill="none"
      >
        {/* Robot Head */}
        <motion.rect
          x="25"
          y="20"
          width="50"
          height="40"
          rx="8"
          stroke="url(#robotGradient)"
          strokeWidth="2"
          fill="rgba(0,229,255,0.1)"
          animate={animated ? { strokeWidth: [2, 3, 2] } : {}}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />

        {/* Eyes */}
        <motion.circle
          cx="35"
          cy="35"
          r="4"
          fill="#00E5FF"
          animate={animated ? { opacity: [1, 0.3, 1], scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.circle
          cx="65"
          cy="35"
          r="4"
          fill="#00E5FF"
          animate={animated ? { opacity: [1, 0.3, 1], scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.1 }}
        />

        {/* Mouth/Speaker */}
        <rect x="40" y="45" width="20" height="8" rx="4" stroke="#FF00FF" strokeWidth="1" fill="rgba(255,0,255,0.2)" />

        {/* Body */}
        <rect
          x="30"
          y="60"
          width="40"
          height="30"
          rx="6"
          stroke="url(#robotGradient)"
          strokeWidth="2"
          fill="rgba(0,229,255,0.05)"
        />

        {/* Arms */}
        <motion.line
          x1="25"
          y1="70"
          x2="15"
          y2="80"
          stroke="#FFD600"
          strokeWidth="3"
          strokeLinecap="round"
          animate={animated ? { rotate: [0, 10, -10, 0] } : {}}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          style={{ transformOrigin: "25px 70px" }}
        />
        <motion.line
          x1="75"
          y1="70"
          x2="85"
          y2="80"
          stroke="#FFD600"
          strokeWidth="3"
          strokeLinecap="round"
          animate={animated ? { rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
          style={{ transformOrigin: "75px 70px" }}
        />

        {/* Circuit Lines */}
        <motion.path
          d="M35 25 L45 25 M55 25 L65 25 M40 50 L60 50"
          stroke="#00E5FF"
          strokeWidth="1"
          opacity="0.6"
          animate={animated ? { pathLength: [0, 1, 0] } : {}}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />

        <defs>
          <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#FF00FF" />
            <stop offset="100%" stopColor="#FFD600" />
          </linearGradient>
        </defs>
      </svg>

      {/* Digital Particles */}
      {animated && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [-10, 10, -10],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
