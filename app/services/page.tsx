import { LayoutWrapper } from "@/components/layout-wrapper"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedText } from "@/components/animated-text"
import { GlitchText } from "@/components/glitch-text"
import { AnimatedServiceIcon } from "@/components/animated-service-icons"
import {
  ArrowRight,
  Bot,
  Zap,
  Palette,
  Users,
  CheckCircle,
  Clock,
  Target,
  Lightbulb,
  Code,
  Database,
  Globe,
  Workflow,
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: "ai-agents",
    icon: Bot,
    title: "AI Agent Development",
    subtitle: "Intelligent automation that thinks and acts",
    description:
      "Custom AI agents built with cutting-edge technologies to automate complex decision-making processes and enhance your business operations.",
    color: "primary",
    features: [
      "OpenAI SDK Integration",
      "Google AI SDK Implementation",
      "crewAI Multi-Agent Systems",
      "Custom AI Model Training",
      "Natural Language Processing",
      "Intelligent Decision Making",
    ],
    technologies: ["OpenAI GPT-4", "Google Gemini", "crewAI", "LangChain", "Vector Databases", "RAG Systems"],
    process: [
      { step: "Discovery", description: "Analyze your business needs and identify automation opportunities" },
      { step: "Design", description: "Create AI agent architecture and workflow specifications" },
      { step: "Development", description: "Build and train custom AI agents using latest SDKs" },
      { step: "Integration", description: "Seamlessly integrate agents into your existing systems" },
      { step: "Optimization", description: "Monitor performance and continuously improve agent capabilities" },
    ],
  },
  {
    id: "automation",
    icon: Zap,
    title: "Process Automation",
    subtitle: "Streamline workflows with intelligent automation",
    description:
      "End-to-end process automation using n8n and custom solutions to eliminate manual tasks and boost productivity.",
    color: "secondary",
    features: [
      "n8n Workflow Automation",
      "API Integration & Orchestration",
      "Data Pipeline Creation",
      "Webhook Systems",
      "Cloud Automation",
      "Real-time Monitoring",
    ],
    technologies: ["n8n", "Zapier", "Make.com", "REST APIs", "GraphQL", "Cloud Functions"],
    process: [
      { step: "Audit", description: "Map current processes and identify automation opportunities" },
      { step: "Strategy", description: "Design optimal automation workflows and integrations" },
      { step: "Implementation", description: "Build robust automation systems with n8n and custom code" },
      { step: "Testing", description: "Thoroughly test all workflows and error handling scenarios" },
      { step: "Deployment", description: "Launch automation with monitoring and maintenance support" },
    ],
  },
  {
    id: "creative",
    icon: Palette,
    title: "Creative Automation",
    subtitle: "AI-powered design and content generation",
    description:
      "Automated creative services including logo design, video generation, and brand asset creation using AI technologies.",
    color: "accent",
    features: [
      "AI Video Generation",
      "Automated Logo Design",
      "Thumbnail Creation",
      "Brand Asset Generation",
      "Content Automation",
      "Style Consistency",
    ],
    technologies: ["DALL-E", "Midjourney", "Runway ML", "Stable Diffusion", "Adobe APIs", "Figma API"],
    process: [
      { step: "Brief", description: "Understand your brand guidelines and creative requirements" },
      { step: "Setup", description: "Configure AI tools and establish brand-consistent templates" },
      { step: "Generation", description: "Create automated workflows for consistent asset production" },
      { step: "Review", description: "Quality assurance and brand alignment verification" },
      { step: "Delivery", description: "Automated delivery systems and ongoing creative support" },
    ],
  },
  {
    id: "consulting",
    icon: Users,
    title: "AI Strategy Consulting",
    subtitle: "Expert guidance for AI transformation",
    description:
      "Strategic consulting to help you navigate AI adoption, from initial assessment to full-scale implementation.",
    color: "primary",
    features: [
      "AI Readiness Assessment",
      "Technology Stack Planning",
      "ROI Analysis & Projections",
      "Implementation Roadmaps",
      "Team Training & Support",
      "Ongoing Optimization",
    ],
    technologies: ["Strategic Planning", "Technology Assessment", "Change Management", "Training Programs"],
    process: [
      { step: "Assessment", description: "Evaluate current capabilities and AI readiness" },
      { step: "Strategy", description: "Develop comprehensive AI adoption roadmap" },
      { step: "Planning", description: "Create detailed implementation timeline and resource allocation" },
      { step: "Execution", description: "Guide implementation with hands-on support and training" },
      { step: "Evolution", description: "Continuous optimization and scaling strategies" },
    ],
  },
]

const benefits = [
  {
    icon: Clock,
    title: "Save Time",
    description: "Automate repetitive tasks and focus on high-value activities",
  },
  {
    icon: Target,
    title: "Increase Accuracy",
    description: "Reduce human error with intelligent automation systems",
  },
  {
    icon: Lightbulb,
    title: "Drive Innovation",
    description: "Leverage cutting-edge AI to stay ahead of competition",
  },
  {
    icon: Database,
    title: "Scale Efficiently",
    description: "Handle growing workloads without proportional resource increases",
  },
]

export default function ServicesPage() {
  return (
    <LayoutWrapper>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center">
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 text-primary">
                <Workflow className="w-4 h-4 mr-2" />
                Our Services
              </Badge>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
              <span className="block text-balance">
                <AnimatedText text="Comprehensive AI Solutions" delay={300} />
              </span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                <GlitchText text="For Every Business Need" className="animate-glow" />
              </span>
            </h1>

            <div className="mt-6 max-w-3xl mx-auto">
              <AnimatedText
                text="From intelligent AI agents to creative automation, we provide end-to-end solutions that transform how your business operates. Discover our comprehensive suite of AI-powered services."
                className="text-lg leading-8 text-muted-foreground text-balance"
                delay={2000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <Card className="p-8 h-full bg-gradient-to-br from-card via-card to-muted/20 hover:shadow-xl transition-all duration-500 group">
                    <div className="flex items-center mb-6">
                      <AnimatedServiceIcon
                        icon={service.icon}
                        color={service.color as "primary" | "secondary" | "accent"}
                        className="w-16 h-16 mr-4"
                      />
                      <div>
                        <h2 className="text-2xl font-bold">{service.title}</h2>
                        <p className="text-muted-foreground">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>

                    <div className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                          Key Features
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.features.map((feature) => (
                            <div key={feature} className="flex items-center text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Code className="h-4 w-4 mr-2 text-blue-500" />
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className={`border-${service.color}/30 text-${service.color}`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold flex items-center">
                      <Globe className="h-5 w-5 mr-2 text-primary" />
                      Our Process
                    </h3>
                    <div className="space-y-4">
                      {service.process.map((step, stepIndex) => (
                        <Card key={step.step} className="p-4 hover:shadow-md transition-all duration-300 group">
                          <div className="flex items-start space-x-4">
                            <div
                              className={`flex-shrink-0 w-8 h-8 rounded-full bg-${service.color}/10 flex items-center justify-center text-sm font-semibold text-${service.color}`}
                            >
                              {stepIndex + 1}
                            </div>
                            <div>
                              <h4 className="font-semibold mb-1">{step.step}</h4>
                              <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                    <Button asChild className="w-full animate-glow">
                      <Link href="/contact">
                        Get Started with {service.title}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Our AI Solutions?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Transform your business with measurable benefits and competitive advantages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card
                key={benefit.title}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 group hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Comparison */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Service Comparison</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose the right service package for your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="p-6 hover:shadow-lg transition-all duration-300 group hover:scale-105">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <div
                      className={`p-4 rounded-xl bg-${service.color}/10 group-hover:bg-${service.color}/20 transition-colors`}
                    >
                      <service.icon className={`h-8 w-8 text-${service.color}`} />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.subtitle}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature) => (
                      <div key={feature} className="flex items-center text-xs text-muted-foreground">
                        <CheckCircle className="h-3 w-3 mr-2 text-green-500" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href={`#${service.id}`}>Learn More</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 mb-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Get Started?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's discuss which AI solution is perfect for your business needs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="animate-glow">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </LayoutWrapper>
  )
}
