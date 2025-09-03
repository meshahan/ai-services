"use client"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedText } from "@/components/animated-text"
import { GlitchText } from "@/components/glitch-text"
import { ArrowRight, Bot, Zap, Palette, Calendar, TrendingUp, Filter, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PortfolioCardEnhanced } from "@/components/portfolio-card-enhanced"

const categories = [
  { id: "all", name: "All Projects", icon: Filter },
  { id: "ai-agents", name: "AI Agents", icon: Bot },
  { id: "automation", name: "Automation", icon: Zap },
  { id: "creative", name: "Creative", icon: Palette },
]

const portfolioItems = [
  {
    id: 1,
    title: "E-commerce Customer Service AI Agent",
    category: "ai-agents",
    description: "Intelligent customer service agent handling 10,000+ queries daily with 95% accuracy",
    image: "/ai-customer-service-dashboard-with-chat-interface.png",
    technologies: ["OpenAI GPT-4", "crewAI", "React", "Node.js"],
    client: "RetailTech Solutions",
    duration: "3 months",
    results: ["95% Query Resolution", "60% Cost Reduction", "24/7 Availability"],
    type: "case-study",
    featured: true,
  },
  {
    id: 2,
    title: "Multi-Agent Content Creation System",
    category: "ai-agents",
    description: "Collaborative AI agents for automated blog writing, editing, and SEO optimization",
    image: "/ai-content-creation-workflow-with-multiple-agents.png",
    technologies: ["crewAI", "OpenAI SDK", "Python", "WordPress API"],
    client: "ContentFlow Media",
    duration: "2 months",
    results: ["300% Content Output", "85% SEO Score", "50% Time Savings"],
    type: "case-study",
    featured: false,
  },
  {
    id: 3,
    title: "Financial Data Processing Automation",
    category: "automation",
    description: "End-to-end automation of financial reporting and compliance workflows",
    image: "/financial-dashboard-with-automated-data-processing.png",
    technologies: ["n8n", "Python", "PostgreSQL", "REST APIs"],
    client: "FinanceCore Inc",
    duration: "4 months",
    results: ["90% Time Reduction", "Zero Errors", "$500K Annual Savings"],
    type: "case-study",
    featured: true,
  },
  {
    id: 4,
    title: "Social Media Management Automation",
    category: "automation",
    description: "Automated social media posting, engagement tracking, and performance analytics",
    image: "/social-media-automation-dashboard-with-analytics.png",
    technologies: ["n8n", "Social APIs", "MongoDB", "React"],
    client: "SocialGrow Agency",
    duration: "6 weeks",
    results: ["500% Posting Efficiency", "200% Engagement", "Real-time Analytics"],
    type: "case-study",
    featured: false,
  },
  {
    id: 5,
    title: "AI-Generated Brand Identity Suite",
    category: "creative",
    description: "Complete brand identity generation including logos, color palettes, and marketing materials",
    image: "/ai-generated-brand-identity-with-logos-and-colors.png",
    technologies: ["DALL-E", "Midjourney", "Adobe APIs", "Figma API"],
    client: "StartupLaunch Co",
    duration: "2 weeks",
    results: ["50+ Logo Variations", "Complete Brand Guide", "Marketing Assets"],
    type: "design",
    featured: false,
  },
  {
    id: 6,
    title: "Automated Video Content Pipeline",
    category: "creative",
    description: "AI-powered video generation system for educational content and marketing materials",
    image: "/ai-video-generation-pipeline-with-automated-editin.png",
    technologies: ["Runway ML", "OpenAI", "FFmpeg", "Python"],
    client: "EduTech Platform",
    duration: "8 weeks",
    results: ["100+ Videos/Week", "80% Cost Reduction", "Consistent Quality"],
    type: "video",
    featured: true,
  },
  {
    id: 7,
    title: "Real Estate Lead Generation AI",
    category: "ai-agents",
    description: "Intelligent lead qualification and nurturing system with personalized communication",
    image: "/real-estate-ai-dashboard-with-lead-management.png",
    technologies: ["OpenAI SDK", "CRM Integration", "WhatsApp API", "Analytics"],
    client: "PropertyPro Realty",
    duration: "10 weeks",
    results: ["300% Lead Quality", "50% Conversion Rate", "Automated Follow-up"],
    type: "case-study",
    featured: false,
  },
  {
    id: 8,
    title: "Healthcare Appointment Automation",
    category: "automation",
    description: "Complete patient appointment scheduling and reminder system with AI assistance",
    image: "/healthcare-appointment-automation-system-dashboard.png",
    technologies: ["n8n", "Calendar APIs", "SMS Gateway", "EMR Integration"],
    client: "MedCare Clinics",
    duration: "12 weeks",
    results: ["95% Booking Accuracy", "60% No-show Reduction", "Staff Time Savings"],
    type: "case-study",
    featured: false,
  },
]

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedProject, setSelectedProject] = useState<(typeof portfolioItems)[0] | null>(null)

  const filteredProjects = portfolioItems.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory,
  )

  const featuredProjects = portfolioItems.filter((item) => item.featured)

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
                <TrendingUp className="w-4 h-4 mr-2" />
                Our Portfolio
              </Badge>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
              <span className="block text-balance">
                <AnimatedText text="Transforming Businesses" delay={300} />
              </span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                <GlitchText text="With AI Innovation" className="animate-glow" />
              </span>
            </h1>

            <div className="mt-6 max-w-3xl mx-auto">
              <AnimatedText
                text="Explore our successful AI implementations, automation solutions, and creative projects that have delivered measurable results for businesses across industries."
                className="text-lg leading-8 text-muted-foreground text-balance"
                delay={2000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Highlighting our most impactful AI solutions and automation successes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.slice(0, 2).map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-500 group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Badge className="mb-2">{project.client}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs">
                      {categories.find((cat) => cat.id === project.category)?.name}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.duration}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    {project.results.map((result, index) => (
                      <div key={index} className="text-xs">
                        <div className="font-semibold text-primary">{result.split(" ")[0]}</div>
                        <div className="text-muted-foreground">{result.split(" ").slice(1).join(" ")}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Filter & Grid */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">All Projects</h2>
            <p className="mt-4 text-lg text-muted-foreground">Browse our complete portfolio by category</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <PortfolioCardEnhanced
                key={project.id}
                project={project}
                categoryName={categories.find((cat) => cat.id === project.category)?.name || ""}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <Image
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                width={800}
                height={400}
                className="w-full h-64 object-cover"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 bg-black/60 text-white hover:bg-black/80"
                onClick={() => setSelectedProject(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="outline">{categories.find((cat) => cat.id === selectedProject.category)?.name}</Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 mr-1" />
                  {selectedProject.duration}
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">{selectedProject.title}</h2>
              <p className="text-muted-foreground mb-6">{selectedProject.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="font-semibold mb-3">Client</h3>
                  <p className="text-muted-foreground mb-6">{selectedProject.client}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Key Results</h3>
                  <div className="space-y-3">
                    {selectedProject.results.map((result, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        <span className="text-sm">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <Button asChild className="animate-glow">
                  <Link href="/contact">
                    Start Similar Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" onClick={() => setSelectedProject(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 mb-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Create Your Success Story?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's build an AI solution that delivers measurable results for your business.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="animate-glow">
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </LayoutWrapper>
  )
}
