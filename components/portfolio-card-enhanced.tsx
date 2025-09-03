"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Calendar, Users, Play } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

interface PortfolioCardProps {
  project: {
    id: number
    title: string
    category: string
    description: string
    image: string
    technologies: string[]
    client: string
    duration: string
    results: string[]
    type: string
    featured: boolean
  }
  categoryName: string
  onClick: () => void
}

export function PortfolioCardEnhanced({ project, categoryName, onClick }: PortfolioCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="absolute -inset-1 rounded-lg opacity-0"
        style={{
          background: "linear-gradient(45deg, #00E5FF, #FF00FF, #FFD600, #00E5FF)",
          backgroundSize: "400% 400%",
        }}
        animate={
          isHovered
            ? {
                opacity: [0, 0.6, 0.4],
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }
            : { opacity: 0 }
        }
        transition={{
          opacity: { duration: 0.3 },
          backgroundPosition: { duration: 2, repeat: Number.POSITIVE_INFINITY },
        }}
      />

      <Card className="relative overflow-hidden cursor-pointer bg-card/90 backdrop-blur-sm border-0" onClick={onClick}>
        <motion.div
          className="relative overflow-hidden"
          style={{
            transformStyle: "preserve-3d",
          }}
          whileHover={{
            rotateX: 5,
            rotateY: 5,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.4 }}>
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover"
            />
          </motion.div>

          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-white text-center"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.div whileHover={{ scale: 1.2, rotate: 180 }} transition={{ duration: 0.3 }}>
                  <ExternalLink className="w-8 h-8 mx-auto mb-2" />
                </motion.div>
                <span className="text-sm font-medium">View Details</span>
              </motion.div>
            </div>

            <motion.div
              className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-400"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            />
            <motion.div
              className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-400"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25 }}
            />
            <motion.div
              className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-400"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            />
            <motion.div
              className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-400"
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35 }}
            />
          </motion.div>

          {project.type === "video" && (
            <motion.div
              className="absolute top-4 right-4"
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="bg-black/60 rounded-full p-2 backdrop-blur-sm">
                <Play className="w-4 h-4 text-white" />
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="text-xs">
              {categoryName}
            </Badge>
            {project.featured && (
              <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring", stiffness: 400 }}>
                <Badge className="text-xs bg-accent text-accent-foreground">Featured</Badge>
              </motion.div>
            )}
          </div>

          <motion.h3 className="font-semibold mb-2 transition-colors" whileHover={{ color: "hsl(var(--primary))" }}>
            {project.title}
          </motion.h3>

          <p className="text-sm text-muted-foreground mb-3">{project.description}</p>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <motion.div
              className="flex items-center"
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Users className="w-3 h-3 mr-1" />
              {project.client}
            </motion.div>
            <motion.div
              className="flex items-center"
              whileHover={{ x: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Calendar className="w-3 h-3 mr-1" />
              {project.duration}
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
