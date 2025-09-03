"use client"

import { useEffect, useRef, useCallback, useMemo } from "react"
import { motion } from "framer-motion"

interface OptimizedAnimatedBackgroundProps {
  particleCount?: number
  enableTrails?: boolean
}

export function OptimizedAnimatedBackground({
  particleCount = 40,
  enableTrails = true,
}: OptimizedAnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const particlesRef = useRef<any[]>([])
  const wavePointsRef = useRef<any[]>([])
  const timeRef = useRef(0)

  const colors = useMemo(() => ["#00E5FF", "#FF00FF", "#FFD600", "#00FF88", "#FF6B6B"], [])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()

    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    canvas.style.width = rect.width + "px"
    canvas.style.height = rect.height + "px"

    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.scale(dpr, dpr)
    }
  }, [])

  const initializeParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    particlesRef.current = []
    wavePointsRef.current = []

    // Reduce particle count on mobile devices
    const isMobile = window.innerWidth < 768
    const adjustedCount = isMobile ? Math.floor(particleCount / 2) : particleCount

    for (let i = 0; i < adjustedCount; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 100,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        vz: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.8 + 0.2,
        trail: enableTrails ? [] : null,
      })
    }

    // Initialize wave points with reduced density on mobile
    const waveStep = isMobile ? 40 : 20
    for (let i = 0; i < canvas.width; i += waveStep) {
      wavePointsRef.current.push({
        x: i,
        y: canvas.height / 2,
        baseY: canvas.height / 2 + Math.random() * 200 - 100,
        amplitude: Math.random() * 50 + 20,
        frequency: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2,
      })
    }
  }, [particleCount, enableTrails, colors])

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    timeRef.current += 0.01

    // Draw gradient waves with reduced complexity
    ctx.save()
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, `rgba(0, 229, 255, ${0.1 + Math.sin(timeRef.current) * 0.05})`)
    gradient.addColorStop(0.5, `rgba(255, 0, 255, ${0.08 + Math.cos(timeRef.current * 1.2) * 0.04})`)
    gradient.addColorStop(1, `rgba(255, 214, 0, ${0.06 + Math.sin(timeRef.current * 0.8) * 0.03})`)

    ctx.beginPath()
    wavePointsRef.current.forEach((point, index) => {
      point.y = point.baseY + Math.sin(timeRef.current + point.phase + point.x * point.frequency) * point.amplitude
      if (index === 0) {
        ctx.moveTo(point.x, point.y)
      } else {
        ctx.lineTo(point.x, point.y)
      }
    })
    ctx.lineTo(canvas.width, canvas.height)
    ctx.lineTo(0, canvas.height)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()
    ctx.restore()

    // Optimized particle rendering
    particlesRef.current.forEach((particle, index) => {
      // Update trail with length limit
      if (particle.trail) {
        particle.trail.push({ x: particle.x, y: particle.y, opacity: particle.opacity })
        if (particle.trail.length > 10) {
          // Reduced trail length
          particle.trail.shift()
        }
      }

      // Update position
      particle.x += particle.vx * (1 + particle.z / 100)
      particle.y += particle.vy * (1 + particle.z / 100)
      particle.z += particle.vz

      // Bounce off edges
      if (particle.x < 0 || particle.x > canvas.width) {
        particle.vx *= -0.8
        particle.x = Math.max(0, Math.min(canvas.width, particle.x))
      }
      if (particle.y < 0 || particle.y > canvas.height) {
        particle.vy *= -0.8
        particle.y = Math.max(0, Math.min(canvas.height, particle.y))
      }
      if (particle.z < 0 || particle.z > 100) {
        particle.vz *= -1
      }

      // Draw trail (if enabled)
      if (particle.trail) {
        particle.trail.forEach((trailPoint: any, trailIndex: number) => {
          const trailOpacity = (trailIndex / particle.trail.length) * particle.opacity * 0.3
          const trailSize = particle.size * (trailIndex / particle.trail.length) * 0.5

          ctx.beginPath()
          ctx.arc(trailPoint.x, trailPoint.y, trailSize, 0, Math.PI * 2)
          ctx.fillStyle =
            particle.color +
            Math.floor(trailOpacity * 255)
              .toString(16)
              .padStart(2, "0")
          ctx.fill()
        })
      }

      // Draw main particle
      const perspectiveSize = particle.size * (1 + particle.z / 200)
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, perspectiveSize, 0, Math.PI * 2)

      const particleGradient = ctx.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        perspectiveSize * 2,
      )
      particleGradient.addColorStop(0, particle.color + "FF")
      particleGradient.addColorStop(0.5, particle.color + "80")
      particleGradient.addColorStop(1, particle.color + "00")

      ctx.fillStyle = particleGradient
      ctx.fill()

      // Optimized connections (only check nearby particles)
      for (let i = index + 1; i < Math.min(index + 5, particlesRef.current.length); i++) {
        const otherParticle = particlesRef.current[i]
        const dx = particle.x - otherParticle.x
        const dy = particle.y - otherParticle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 100) {
          const connectionOpacity = (1 - distance / 100) * 0.3

          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(otherParticle.x, otherParticle.y)
          ctx.strokeStyle =
            particle.color +
            Math.floor(connectionOpacity * 255)
              .toString(16)
              .padStart(2, "0")
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    })

    animationRef.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    resizeCanvas()
    initializeParticles()
    animate()

    // Debounced resize handler
    let resizeTimeout: NodeJS.Timeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        resizeCanvas()
        initializeParticles()
      }, 250)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      clearTimeout(resizeTimeout)
    }
  }, [resizeCanvas, initializeParticles, animate])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(0,229,255,0.05) 50%, transparent 100%)",
          zIndex: 2,
        }}
        animate={{
          x: [0, 50, -25, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </>
  )
}
