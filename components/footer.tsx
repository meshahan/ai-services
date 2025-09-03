"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap, Github, Twitter, Linkedin, Mail } from "lucide-react"
import { motion } from "framer-motion"

const navigation = {
  main: [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "AI Agent Development", href: "/services#ai-agents" },
    { name: "Process Automation", href: "/services#automation" },
    { name: "Creative Services", href: "/services#creative" },
    { name: "Consulting", href: "/services#consulting" },
  ],
  social: [
    {
      name: "Twitter",
      href: "#",
      icon: Twitter,
      color: "text-primary",
      glowColor: "#00E5FF",
    },
    {
      name: "GitHub",
      href: "#",
      icon: Github,
      color: "text-secondary",
      glowColor: "#FF00FF",
    },
    {
      name: "LinkedIn",
      href: "#",
      icon: Linkedin,
      color: "text-accent",
      glowColor: "#FFD600",
    },
    {
      name: "Email",
      href: "mailto:hello@nexa-agents.com",
      icon: Mail,
      color: "text-primary",
      glowColor: "#00E5FF",
    },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-card/50 via-card/80 to-card border-t border-primary/20 shadow-lg shadow-primary/5">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-primary animate-glow" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Nexa Agents
              </span>
            </Link>
            <p className="text-sm leading-6 text-muted-foreground max-w-md">
              Building intelligent AI agent applications and creative automation solutions. From OpenAI SDK to n8n
              automation, we deliver cutting-edge AI-powered services that transform businesses.
            </p>
            <div className="flex space-x-6">
              {navigation.social.map((item, index) => (
                <motion.div
                  key={item.name}
                  whileHover={{
                    scale: 1.2,
                    y: -2,
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Link href={item.href} className="relative group">
                    <motion.div
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(circle, ${item.glowColor}40, transparent 70%)`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: index * 0.2,
                      }}
                    />

                    <motion.div
                      className="relative p-3 rounded-full bg-gradient-to-br from-muted/30 to-muted/60 group-hover:from-primary/10 group-hover:to-secondary/10 border border-border/50 group-hover:border-primary/30 transition-all duration-300"
                      whileHover={{
                        boxShadow: `0 0 20px ${item.glowColor}60, 0 0 40px ${item.glowColor}30`,
                      }}
                    >
                      <item.icon
                        className={`h-5 w-5 text-muted-foreground group-hover:${item.color} transition-colors duration-300`}
                        aria-hidden="true"
                      />
                    </motion.div>
                    <span className="sr-only">{item.name}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Company
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.main.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm leading-6 text-muted-foreground hover:text-primary transition-colors duration-300 hover:translate-x-1 transform"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                  Services
                </h3>
                <ul role="list" className="mt-6 space-y-4">
                  {navigation.services.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm leading-6 text-muted-foreground hover:text-secondary transition-colors duration-300 hover:translate-x-1 transform"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1">
              <div>
                <h3 className="text-sm font-semibold leading-6 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Get Started
                </h3>
                <p className="mt-6 text-sm leading-6 text-muted-foreground">
                  Ready to transform your business with AI? Let's discuss your project and build something amazing
                  together.
                </p>
                <div className="mt-6">
                  <Button
                    asChild
                    className="animate-glow bg-gradient-to-r from-primary via-secondary to-accent hover:from-primary/80 hover:via-secondary/80 hover:to-accent/80 font-semibold tracking-wide"
                  >
                    <Link href="/contact">Start Your Project</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 pt-8 sm:mt-20 lg:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-muted-foreground">&copy; 2024 Nexa Agents. All rights reserved.</p>
            <div className="mt-4 sm:mt-0">
              <div className="flex space-x-6 text-xs leading-5 text-muted-foreground">
                <Link href="/privacy" className="hover:text-primary transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-secondary transition-colors duration-300">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
