import { LayoutWrapper } from "@/components/layout-wrapper"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedText } from "@/components/animated-text"
import { GlitchText } from "@/components/glitch-text"
import { ArrowRight, Bot, Zap, Target, Users, Lightbulb, Shield, Rocket, Brain, Code, Palette } from "lucide-react"
import Link from "next/link"

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We push the boundaries of what's possible with AI, constantly exploring new technologies and methodologies.",
    color: "text-primary",
  },
  {
    icon: Shield,
    title: "Trust & Reliability",
    description:
      "Our solutions are built with security, privacy, and reliability at their core, ensuring your business stays protected.",
    color: "text-secondary",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description:
      "Every solution is tailored to your unique needs, with ongoing support and collaboration throughout the journey.",
    color: "text-accent",
  },
  {
    icon: Target,
    title: "Results Driven",
    description:
      "We measure success by the tangible impact our AI solutions have on your business operations and growth.",
    color: "text-primary",
  },
]

const timeline = [
  {
    year: "2024",
    title: "AI Agent Revolution",
    description: "Launched advanced AI agent development services using OpenAI SDK and crewAI, serving 50+ clients.",
    status: "current",
  },
  {
    year: "2023",
    title: "Creative Automation Expansion",
    description:
      "Expanded into AI-powered creative services, including video generation and automated design workflows.",
    status: "completed",
  },
  {
    year: "2022",
    title: "n8n Automation Mastery",
    description:
      "Became certified n8n automation specialists, streamlining complex business processes for enterprises.",
    status: "completed",
  },
  {
    year: "2021",
    title: "Foundation & Vision",
    description: "Founded Nexa Agents with a mission to democratize AI automation for businesses of all sizes.",
    status: "completed",
  },
]

const expertise = [
  {
    icon: Bot,
    title: "AI Agent Development",
    skills: ["OpenAI SDK", "Google AI SDK", "crewAI", "LangChain", "Custom AI Models"],
    color: "primary",
  },
  {
    icon: Zap,
    title: "Process Automation",
    skills: ["n8n Workflows", "API Integration", "Data Pipeline", "Webhook Systems", "Cloud Automation"],
    color: "secondary",
  },
  {
    icon: Palette,
    title: "Creative Automation",
    skills: ["AI Video Generation", "Logo Design", "Thumbnail Creation", "Brand Assets", "Content Creation"],
    color: "accent",
  },
  {
    icon: Code,
    title: "Technical Implementation",
    skills: ["Full-Stack Development", "Cloud Architecture", "Database Design", "API Development", "DevOps"],
    color: "primary",
  },
]

export default function AboutPage() {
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
                <Brain className="w-4 h-4 mr-2" />
                About Nexa Agents
              </Badge>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
              <span className="block text-balance">
                <AnimatedText text="Pioneering the Future of" delay={300} />
              </span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                <GlitchText text="AI Automation" className="animate-glow" />
              </span>
            </h1>

            <div className="mt-6 max-w-3xl mx-auto">
              <AnimatedText
                text="We are a team of AI specialists, automation experts, and creative technologists dedicated to transforming how businesses operate through intelligent automation and cutting-edge AI solutions."
                className="text-lg leading-8 text-muted-foreground text-balance"
                delay={2000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                To democratize AI automation by making advanced AI agent technologies accessible to businesses of all
                sizes. We believe that every organization should have the power to leverage intelligent automation to
                streamline operations, enhance creativity, and drive growth.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Through our expertise in OpenAI SDK, Google AI, crewAI, and n8n automation, we bridge the gap between
                cutting-edge AI research and practical business applications.
              </p>
              <Button asChild className="animate-glow">
                <Link href="/contact">
                  Start Your AI Journey
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-center mb-4">
                  <Rocket className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Our Vision</h3>
                </div>
                <p className="text-muted-foreground">
                  To be the leading force in AI agent development and creative automation, empowering businesses
                  worldwide to achieve unprecedented levels of efficiency, innovation, and growth through intelligent
                  automation solutions.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Core Values</h2>
            <p className="mt-4 text-lg text-muted-foreground">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="p-8 hover:shadow-lg transition-all duration-300 group hover:scale-105"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 p-3 rounded-lg bg-${value.color.split("-")[1]}/10`}>
                    <value.icon className={`h-6 w-6 ${value.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Journey</h2>
            <p className="mt-4 text-lg text-muted-foreground">Key milestones in our AI automation evolution</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-secondary to-accent"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card
                      className={`p-6 hover:shadow-lg transition-all duration-300 ${
                        item.status === "current" ? "border-primary bg-primary/5" : ""
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <Badge variant={item.status === "current" ? "default" : "secondary"} className="mb-2">
                          {item.year}
                        </Badge>
                        {item.status === "current" && (
                          <Badge variant="outline" className="ml-2 mb-2 border-primary text-primary">
                            Current
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative flex items-center justify-center w-4 h-4 bg-primary rounded-full border-4 border-background z-10">
                    {item.status === "current" && (
                      <div className="absolute w-6 h-6 bg-primary rounded-full animate-ping opacity-75"></div>
                    )}
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Expertise</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Deep technical knowledge across the AI automation spectrum
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertise.map((area, index) => (
              <Card key={area.title} className="p-8 hover:shadow-lg transition-all duration-300 group hover:scale-105">
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-${area.color}/10 mr-4`}>
                    <area.icon className={`h-6 w-6 text-${area.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{area.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={`border-${area.color}/30 text-${area.color} hover:bg-${area.color}/10`}
                    >
                      {skill}
                    </Badge>
                  ))}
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
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Work Together?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's discuss how our AI expertise can transform your business operations.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="animate-glow">
                <Link href="/contact">
                  Get Started Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </LayoutWrapper>
  )
}
