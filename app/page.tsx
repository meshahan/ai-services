import { LayoutWrapper } from "@/components/layout-wrapper"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AnimatedText } from "@/components/animated-text"
import { GlitchText } from "@/components/glitch-text"
import { EnhancedAnimatedBackground } from "@/components/enhanced-animated-background"
import { DigitalRobot } from "@/components/digital-robot"
import { HolographicOverlay } from "@/components/holographic-overlay"
import { DigitalGridBackground } from "@/components/digital-grid-background"
import { PageTransition } from "@/components/page-transition"
import { ScrollProgress } from "@/components/scroll-progress"
import { ArrowRight, Bot, Palette, Zap, Lightbulb, Rocket, Settings, Globe } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <PageTransition>
      <ScrollProgress />
      <LayoutWrapper>
        <Navigation />
        <DigitalGridBackground />

        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
          <EnhancedAnimatedBackground />
          <div
            className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"
            style={{ zIndex: 2 }}
          />

          <div
            className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"
            style={{ zIndex: 2 }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s", zIndex: 2 }}
          />
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-2xl animate-float"
            style={{ animationDelay: "2s", zIndex: 2 }}
          />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8" style={{ zIndex: 3 }}>
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-8 flex justify-center">
                <div
                  className="relative rounded-full px-3 py-1 text-sm leading-6 text-muted-foreground ring-1 ring-border hover:ring-primary/50 transition-all animate-pulse"
                  data-interactive
                >
                  <GlitchText text="Building the future of AI automation" className="mr-2" />
                  <Link href="/services" className="font-semibold text-primary" data-interactive>
                    <span className="absolute inset-0" aria-hidden="true" />
                    Learn more <ArrowRight className="inline h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="flex justify-center mb-8">
                <DigitalRobot size="lg" animated={true} />
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="block text-balance mb-4">
                  <AnimatedText text="Building Intelligent" delay={500} />
                </span>
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  <GlitchText text="AI Agent Applications" className="animate-glow" />
                </span>
              </h1>

              <div className="mt-6">
                <AnimatedText
                  text="From automation to design — we deliver AI-powered solutions using OpenAI SDK, Google SDK, crewAI, and n8n automation. Transform your business with cutting-edge AI agents and creative automation services."
                  className="text-lg leading-8 text-muted-foreground max-w-2xl mx-auto text-balance"
                  delay={2000}
                />
              </div>

              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button
                  size="lg"
                  asChild
                  className="animate-glow hover:scale-105 transition-transform group"
                  data-interactive
                >
                  <Link href="/contact">
                    <span className="group-hover:animate-pulse">Get Started</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="hover:scale-105 transition-transform bg-transparent group"
                  data-interactive
                >
                  <Link href="/portfolio">
                    <span className="group-hover:animate-pulse">View Portfolio</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Core Services</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Comprehensive AI solutions tailored to your business needs
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <HolographicOverlay intensity="medium">
                <Card
                  className="relative overflow-hidden p-8 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 group hover:scale-105 cursor-pointer"
                  data-interactive
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors group-hover:animate-bounce">
                      <Bot className="h-6 w-6 text-primary group-hover:animate-spin" />
                    </div>
                    <DigitalRobot size="sm" animated={true} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    AI Agent Development
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Custom AI agents using OpenAI SDK, Google SDK, and crewAI for intelligent automation and
                    decision-making.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full group-hover:animate-pulse">
                      OpenAI SDK
                    </span>
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full group-hover:animate-pulse">
                      crewAI
                    </span>
                    <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full group-hover:animate-pulse">
                      Google SDK
                    </span>
                  </div>
                </Card>
              </HolographicOverlay>

              <HolographicOverlay intensity="medium">
                <Card
                  className="relative overflow-hidden p-8 hover:shadow-lg hover:shadow-secondary/25 transition-all duration-300 group hover:scale-105 cursor-pointer"
                  data-interactive
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors group-hover:animate-bounce">
                      <Zap className="h-6 w-6 text-secondary group-hover:animate-pulse" />
                    </div>
                    <DigitalRobot size="sm" animated={true} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors">
                    Process Automation
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Streamline workflows with n8n automation, connecting systems and eliminating manual tasks.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded-full group-hover:animate-pulse">
                      n8n
                    </span>
                    <span className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded-full group-hover:animate-pulse">
                      Workflows
                    </span>
                    <span className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded-full group-hover:animate-pulse">
                      Integration
                    </span>
                  </div>
                </Card>
              </HolographicOverlay>

              <HolographicOverlay intensity="medium" className="sm:col-span-2 lg:col-span-1">
                <Card
                  className="relative overflow-hidden p-8 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 group hover:scale-105 cursor-pointer"
                  data-interactive
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors group-hover:animate-bounce">
                      <Palette className="h-6 w-6 text-accent group-hover:animate-spin" />
                    </div>
                    <DigitalRobot size="sm" animated={true} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors">
                    Creative Automation
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    AI-powered design services including logos, thumbnails, and video generation for your brand.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full group-hover:animate-pulse">
                      Logo Design
                    </span>
                    <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full group-hover:animate-pulse">
                      Video Gen
                    </span>
                    <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full group-hover:animate-pulse">
                      Graphics
                    </span>
                  </div>
                </Card>
              </HolographicOverlay>
            </div>
          </div>
        </section>

        {/* Expertise & Credibility Section */}
        <section className="relative py-16 sm:py-24">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center mb-16">
              <div className="flex justify-center mb-6">
                <DigitalRobot size="md" animated={true} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                <GlitchText text="Trusted AI Expertise" className="animate-glow" />
              </h2>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                At Nexa, we specialize in cutting-edge AI agent development, intelligent automation, and creative
                services. Our team leverages industry-leading technologies including OpenAI SDK, Google SDK, crewAI, and
                n8n to deliver transformative solutions that drive real business results. From concept to deployment, we
                build AI systems that think, learn, and adapt to your unique needs.
              </p>

              {/* Technology Stack */}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-full border border-primary/20 animate-pulse">
                  OpenAI SDK
                </span>
                <span
                  className="px-4 py-2 text-sm bg-secondary/10 text-secondary rounded-full border border-secondary/20 animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                >
                  Google SDK
                </span>
                <span
                  className="px-4 py-2 text-sm bg-accent/10 text-accent rounded-full border border-accent/20 animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                >
                  crewAI
                </span>
                <span
                  className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-full border border-primary/20 animate-pulse"
                  style={{ animationDelay: "0.6s" }}
                >
                  n8n Automation
                </span>
              </div>
            </div>

            {/* Why Choose Nexa Cards */}
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Why Choose Nexa?</h3>
              <p className="mt-4 text-lg text-muted-foreground">Four pillars that set us apart in the AI landscape</p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <HolographicOverlay intensity="medium">
                <Card className="relative overflow-hidden p-6 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 group hover:scale-105 cursor-pointer text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors group-hover:animate-bounce">
                      <Lightbulb className="h-8 w-8 text-primary group-hover:animate-pulse" />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">Innovation</h4>
                  <p className="text-sm text-muted-foreground">
                    Cutting-edge AI solutions that push the boundaries of what's possible
                  </p>
                </Card>
              </HolographicOverlay>

              <HolographicOverlay intensity="medium">
                <Card className="relative overflow-hidden p-6 hover:shadow-lg hover:shadow-secondary/25 transition-all duration-300 group hover:scale-105 cursor-pointer text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors group-hover:animate-bounce">
                      <Rocket className="h-8 w-8 text-secondary group-hover:animate-pulse" />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3 group-hover:text-secondary transition-colors">Speed</h4>
                  <p className="text-sm text-muted-foreground">
                    Rapid development and deployment to get your AI solutions live faster
                  </p>
                </Card>
              </HolographicOverlay>

              <HolographicOverlay intensity="medium">
                <Card className="relative overflow-hidden p-6 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 group hover:scale-105 cursor-pointer text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors group-hover:animate-bounce">
                      <Settings className="h-8 w-8 text-accent group-hover:animate-spin" />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3 group-hover:text-accent transition-colors">
                    Customization
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Tailored AI agents designed specifically for your business requirements
                  </p>
                </Card>
              </HolographicOverlay>

              <HolographicOverlay intensity="medium">
                <Card className="relative overflow-hidden p-6 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 group hover:scale-105 cursor-pointer text-center">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors group-hover:animate-bounce">
                      <Globe className="h-8 w-8 text-primary group-hover:animate-pulse" />
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                    Global Reach
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Scalable solutions that work across markets and time zones
                  </p>
                </Card>
              </HolographicOverlay>
            </div>

            {/* CTA Button */}
            <div className="mt-16 text-center">
              <Button size="lg" asChild className="animate-glow hover:scale-105 transition-transform group">
                <Link href="/contact">
                  <span className="group-hover:animate-pulse">Start Your AI Journey</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </LayoutWrapper>
    </PageTransition>
  )
}
