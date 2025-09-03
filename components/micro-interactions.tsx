"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function MicroInteractions() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Add micro-interaction styles to buttons
    const buttons = document.querySelectorAll("button, [data-interactive]")

    buttons.forEach((button) => {
      button.addEventListener("mouseenter", () => {
        button.classList.add("animate-pulse")
      })

      button.addEventListener("mouseleave", () => {
        button.classList.remove("animate-pulse")
      })

      button.addEventListener("click", () => {
        button.classList.add("animate-bounce")
        setTimeout(() => {
          button.classList.remove("animate-bounce")
        }, 600)
      })
    })

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{
        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6,182,212,0.05), transparent 40%)`,
      }}
    />
  )
}
