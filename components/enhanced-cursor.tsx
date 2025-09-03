"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function EnhancedCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isMagnetic, setIsMagnetic] = useState(false)
  const [magneticTarget, setMagneticTarget] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setIsHovering(true)

      if (target.matches("button, a, [data-interactive]")) {
        setIsMagnetic(true)
        const rect = target.getBoundingClientRect()
        setMagneticTarget({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        })
      }
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
      setIsMagnetic(false)
    }

    // Add event listeners for interactive elements
    const interactiveElements = document.querySelectorAll("button, a, [data-interactive]")

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    window.addEventListener("mousemove", updateMousePosition)

    return () => {
      window.removeEventListener("mousemove", updateMousePosition)
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [])

  const cursorX = isMagnetic ? mousePosition.x + (magneticTarget.x - mousePosition.x) * 0.3 : mousePosition.x

  const cursorY = isMagnetic ? mousePosition.y + (magneticTarget.y - mousePosition.y) * 0.3 : mousePosition.y

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full mix-blend-difference z-50 pointer-events-none"
        style={{
          background: isHovering ? "radial-gradient(circle, #00E5FF 0%, #FF00FF 50%, #FFD600 100%)" : "#00E5FF",
        }}
        animate={{
          x: cursorX - 12,
          y: cursorY - 12,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-cyan-400/30 rounded-full z-40 pointer-events-none"
        animate={{
          x: cursorX - 24,
          y: cursorY - 24,
          scale: isHovering ? 2 : 1,
          borderColor: isHovering ? "rgba(0, 229, 255, 0.8)" : "rgba(0, 229, 255, 0.3)",
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full z-30 pointer-events-none opacity-60"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
        }}
      />
    </>
  )
}
