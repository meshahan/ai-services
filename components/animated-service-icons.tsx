"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface AnimatedServiceIconProps {
  icon: LucideIcon
  className?: string
  color?: "primary" | "secondary" | "accent"
}

export function AnimatedServiceIcon({ icon: Icon, className = "", color = "primary" }: AnimatedServiceIconProps) {
  const colorClasses = {
    primary: "text-primary group-hover:text-primary",
    secondary: "text-secondary group-hover:text-secondary",
    accent: "text-accent group-hover:text-accent",
  }

  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <motion.div
        className={`absolute inset-0 rounded-full bg-${color}/20 blur-xl`}
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.5, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className={`absolute inset-0 rounded-full border-2 border-${color}/30`}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      <motion.div
        className="relative z-10"
        whileHover={{
          rotate: [0, -10, 10, -5, 5, 0],
          scale: [1, 1.1, 1.05, 1.1, 1],
        }}
        transition={{ duration: 0.6 }}
      >
        <Icon className={`${colorClasses[color]} transition-colors duration-300`} />
      </motion.div>

      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 bg-${color} rounded-full`}
          style={{
            top: `${20 + Math.sin((i * 60 * Math.PI) / 180) * 30}%`,
            left: `${50 + Math.cos((i * 60 * Math.PI) / 180) * 30}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        />
      ))}
    </motion.div>
  )
}
