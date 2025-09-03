"use client"

import { motion } from "framer-motion"
import { DigitalRobot } from "./digital-robot"
import { HolographicOverlay } from "./holographic-overlay"
import { Card } from "./ui/card"
import { Badge } from "./ui/badge"

interface AIAgentShowcaseProps {
  agents: Array<{
    name: string
    description: string
    capabilities: string[]
    status: "active" | "training" | "idle"
  }>
}

export function AIAgentShowcase({ agents }: AIAgentShowcaseProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {agents.map((agent, index) => (
        <motion.div
          key={agent.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <HolographicOverlay intensity="medium">
            <Card className="p-6 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <DigitalRobot size="sm" animated={agent.status === "active"} />
                  <div>
                    <h3 className="font-semibold">{agent.name}</h3>
                    <Badge variant={agent.status === "active" ? "default" : "secondary"} className="text-xs">
                      {agent.status}
                    </Badge>
                  </div>
                </div>
                <motion.div
                  className={`w-3 h-3 rounded-full ${
                    agent.status === "active"
                      ? "bg-green-400"
                      : agent.status === "training"
                        ? "bg-yellow-400"
                        : "bg-gray-400"
                  }`}
                  animate={agent.status === "active" ? { opacity: [1, 0.5, 1] } : {}}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>

              <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

              <div className="space-y-2">
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Capabilities</h4>
                <div className="flex flex-wrap gap-1">
                  {agent.capabilities.map((capability) => (
                    <Badge key={capability} variant="outline" className="text-xs">
                      {capability}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </HolographicOverlay>
        </motion.div>
      ))}
    </div>
  )
}
