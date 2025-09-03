"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap, Moon, Sun, Bot, Cpu, BrainCircuit as Circuit } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/", icon: Zap },
  { name: "About", href: "/about", icon: Bot },
  { name: "Services", href: "/services", icon: Cpu },
  { name: "Portfolio", href: "/portfolio", icon: Circuit },
  { name: "Contact", href: "/contact", icon: Zap },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        "border-b border-cyan-500/30 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-900/70",
        "shadow-lg shadow-cyan-500/20",
        isScrolled
          ? "bg-slate-900/95 shadow-2xl shadow-cyan-500/30"
          : "bg-gradient-to-r from-slate-900/80 via-slate-800/90 to-slate-900/80",
      )}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-pulse" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-glow" />
      </div>

      <nav className="relative mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />
              <Bot className="relative h-8 w-8 text-cyan-400 animate-pulse group-hover:text-cyan-300 transition-colors duration-300" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:via-blue-300 group-hover:to-purple-300 transition-all duration-300">
              NEXA AGENTS
            </span>
            <div className="hidden sm:flex items-center space-x-1 text-xs text-cyan-400/80">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="font-mono">AI ONLINE</span>
            </div>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileMenuOpen(true)}
            className="relative -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 hover:bg-cyan-500/20 border border-cyan-500/30 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <span className="sr-only">Open main menu</span>
            <Menu
              className="relative h-6 w-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"
              aria-hidden="true"
            />
          </Button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item, index) => {
            const IconComponent = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative flex items-center space-x-2 text-sm font-semibold leading-6 tracking-wide uppercase transition-all duration-300 group px-3 py-2 rounded-lg",
                  "hover:text-cyan-400 hover:scale-105 hover:bg-cyan-500/10",
                  "before:absolute before:bottom-0 before:left-0 before:h-0.5 before:w-0 before:bg-gradient-to-r before:from-cyan-400 before:via-blue-400 before:to-purple-400 before:transition-all before:duration-300 hover:before:w-full",
                  pathname === item.href ? "text-cyan-400 before:w-full bg-cyan-500/10" : "text-slate-300",
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <IconComponent className="h-4 w-4 group-hover:animate-pulse" />
                <span>{item.name}</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </Link>
            )
          })}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative hover:bg-cyan-500/10 transition-all duration-300 border border-cyan-500/30 group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded" />
            <Sun className="relative h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-cyan-400" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-cyan-400" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button
            asChild
            className="relative overflow-hidden bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-400 font-semibold tracking-wide border border-cyan-400/50 group"
          >
            <Link href="/contact">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-white/20 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span className="relative flex items-center space-x-2">
                <Bot className="h-4 w-4" />
                <span>GET STARTED</span>
              </span>
            </Link>
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gradient-to-b from-slate-900/98 via-slate-800/95 to-slate-900/98 backdrop-blur-xl px-6 py-6 sm:max-w-sm border-l border-cyan-500/30 shadow-2xl shadow-cyan-500/30">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-transparent to-blue-500/20" />
            </div>

            <div className="relative flex items-center justify-between">
              <Link
                href="/"
                className="-m-1.5 p-1.5 flex items-center space-x-3 group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="relative">
                  <Bot className="h-8 w-8 text-cyan-400 animate-pulse" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
                </div>
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  NEXA AGENTS
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(false)}
                className="relative -m-2.5 rounded-md p-2.5 hover:bg-cyan-500/20 border border-cyan-500/30 group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 rounded" />
                <span className="sr-only">Close menu</span>
                <X className="relative h-6 w-6 text-cyan-400" aria-hidden="true" />
              </Button>
            </div>

            <div className="relative mt-8 flow-root">
              <div className="-my-6 divide-y divide-cyan-500/20">
                <div className="space-y-3 py-6">
                  {navigation.map((item, index) => {
                    const IconComponent = item.icon
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "relative -mx-3 flex items-center space-x-4 rounded-lg px-4 py-4 text-lg font-semibold leading-7 tracking-wide uppercase transition-all duration-300 group overflow-hidden",
                          "hover:bg-cyan-500/15 border border-transparent hover:border-cyan-500/30",
                          pathname === item.href
                            ? "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
                            : "text-slate-200 hover:text-cyan-400",
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        <IconComponent className="relative h-5 w-5 group-hover:animate-pulse" />
                        <span className="relative">{item.name}</span>
                      </Link>
                    )
                  })}
                </div>
                <div className="relative py-6 space-y-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="w-full justify-start hover:bg-cyan-500/15 border-cyan-500/30 text-base group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                    <Sun className="relative h-5 w-5 mr-3 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-cyan-400" />
                    <Moon className="absolute h-5 w-5 ml-3 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-cyan-400" />
                    <span className="relative ml-8 font-semibold">Toggle Theme</span>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="relative w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-400 font-semibold tracking-wide text-base group overflow-hidden"
                  >
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-white/20 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                      <span className="relative flex items-center justify-center space-x-2">
                        <Bot className="h-5 w-5" />
                        <span>GET STARTED</span>
                      </span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
