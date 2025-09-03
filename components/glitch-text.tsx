"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface GlitchTextProps {
  text: string
  className?: string
  trigger?: boolean
}

export function GlitchText({ text, className, trigger = true }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)
  const [glitchText, setGlitchText] = useState(text)

  const glitchChars = "!@#$%^&*()_+-=[]{}|;:,.<>?"

  const createGlitch = () => {
    let result = ""
    for (let i = 0; i < text.length; i++) {
      if (Math.random() < 0.1) {
        result += glitchChars[Math.floor(Math.random() * glitchChars.length)]
      } else {
        result += text[i]
      }
    }
    return result
  }

  useEffect(() => {
    if (!trigger) return

    const interval = setInterval(() => {
      if (Math.random() < 0.05) {
        setIsGlitching(true)
        setGlitchText(createGlitch())

        setTimeout(() => {
          setGlitchText(text)
          setIsGlitching(false)
        }, 100)
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [text, trigger])

  return (
    <span
      className={cn(className, isGlitching && "animate-pulse text-primary")}
      style={{
        textShadow: isGlitching ? "2px 0 #00E5FF, -2px 0 #FF00FF, 0 2px #FFD600" : undefined,
      }}
    >
      {glitchText}
    </span>
  )
}
