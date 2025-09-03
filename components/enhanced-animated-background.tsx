"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function EnhancedAnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const particles: Array<{
      x: number
      y: number
      z: number
      vx: number
      vy: number
      vz: number
      size: number
      color: string
      opacity: number
      trail: Array<{ x: number; y: number; opacity: number }>
    }> = []

    const wavePoints: Array<{
      x: number
      y: number
      baseY: number
      amplitude: number
      frequency: number
      phase: number
    }> = []

    const colors = ["#00E5FF", "#FF00FF", "#FFD600", "#00FF88", "#FF6B6B"]
    let time = 0

    // Create enhanced particles with trails
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 100,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        vz: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.8 + 0.2,
        trail: [],
      })
    }

    // Create wave points for gradient waves
    for (let i = 0; i < canvas.width; i += 20) {
      wavePoints.push({
        x: i,
        y: canvas.height / 2,
        baseY: canvas.height / 2 + Math.random() * 200 - 100,
        amplitude: Math.random() * 50 + 20,
        frequency: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.01

      // Draw animated gradient waves
      ctx.save()
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, `rgba(0, 229, 255, ${0.1 + Math.sin(time) * 0.05})`)
      gradient.addColorStop(0.5, `rgba(255, 0, 255, ${0.08 + Math.cos(time * 1.2) * 0.04})`)
      gradient.addColorStop(1, `rgba(255, 214, 0, ${0.06 + Math.sin(time * 0.8) * 0.03})`)

      ctx.beginPath()
      wavePoints.forEach((point, index) => {
        point.y = point.baseY + Math.sin(time + point.phase + point.x * point.frequency) * point.amplitude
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

      particles.forEach((particle, index) => {
        // Update particle trail
        particle.trail.push({ x: particle.x, y: particle.y, opacity: particle.opacity })
        if (particle.trail.length > 15) {
          particle.trail.shift()
        }

        // Update 3D position with depth-based perspective
        particle.x += particle.vx * (1 + particle.z / 100)
        particle.y += particle.vy * (1 + particle.z / 100)
        particle.z += particle.vz

        // Bounce off edges with depth consideration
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

        // Draw particle trail
        particle.trail.forEach((trailPoint, trailIndex) => {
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

        // Draw main particle with depth-based size
        const perspectiveSize = particle.size * (1 + particle.z / 200)
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, perspectiveSize, 0, Math.PI * 2)

        // Create radial gradient for glow effect
        const particleGradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          perspectiveSize * 3,
        )
        particleGradient.addColorStop(0, particle.color + "FF")
        particleGradient.addColorStop(0.5, particle.color + "80")
        particleGradient.addColorStop(1, particle.color + "00")

        ctx.fillStyle = particleGradient
        ctx.fill()

        // Draw enhanced connections with energy flow
        particles.slice(index + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const dz = particle.z - otherParticle.z
          const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

          if (distance < 120) {
            const connectionOpacity = (1 - distance / 120) * 0.4
            const energyFlow = Math.sin(time * 3 + distance * 0.1) * 0.5 + 0.5

            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)

            const connectionGradient = ctx.createLinearGradient(
              particle.x,
              particle.y,
              otherParticle.x,
              otherParticle.y,
            )
            connectionGradient.addColorStop(
              0,
              particle.color +
                Math.floor(connectionOpacity * energyFlow * 255)
                  .toString(16)
                  .padStart(2, "0"),
            )
            connectionGradient.addColorStop(
              0.5,
              "#FFFFFF" +
                Math.floor(connectionOpacity * 100)
                  .toString(16)
                  .padStart(2, "0"),
            )
            connectionGradient.addColorStop(
              1,
              otherParticle.color +
                Math.floor(connectionOpacity * energyFlow * 255)
                  .toString(16)
                  .padStart(2, "0"),
            )

            ctx.strokeStyle = connectionGradient
            ctx.lineWidth = 1 + energyFlow
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-40" style={{ zIndex: 1 }} />
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(0,229,255,0.05) 50%, transparent 100%)",
          zIndex: 2,
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(255,0,255,0.12) 0%, rgba(255,0,255,0.04) 50%, transparent 100%)",
          zIndex: 2,
        }}
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 90, -70, 0],
          scale: [1, 0.7, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </>
  )
}
