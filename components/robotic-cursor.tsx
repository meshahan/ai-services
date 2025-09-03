"use client"

import { useEffect, useState } from "react"

export function RoboticCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest('button, a, input, textarea, select, [role="button"]')
      setIsHovering(!!isInteractive)
    }

    document.addEventListener("mousemove", updateMousePosition)
    document.addEventListener("mouseover", handleMouseOver)

    return () => {
      document.removeEventListener("mousemove", updateMousePosition)
      document.removeEventListener("mouseover", handleMouseOver)
    }
  }, [])

  return (
    <>
      {/* Main cursor */}
      <div
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          transform: `translate(${mousePosition.x - 12}px, ${mousePosition.y - 12}px)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        <div
          className={`w-full h-full rounded-full border-2 transition-all duration-300 ${
            isHovering ? "border-cyan-400 bg-cyan-400/20 scale-150" : "border-cyan-500 bg-cyan-500/10"
          }`}
        />
      </div>

      {/* Trailing particles */}
      <div
        className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-[9998]"
        style={{
          transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
          transition: "transform 0.2s ease-out",
        }}
      >
        <div className="w-full h-full rounded-full bg-cyan-400/60 animate-pulse" />
      </div>

      <div
        className="fixed top-0 left-0 w-1 h-1 pointer-events-none z-[9997]"
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <div className="w-full h-full rounded-full bg-blue-400/40" />
      </div>
    </>
  )
}
