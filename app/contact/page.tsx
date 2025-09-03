"use client"

import type React from "react"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimatedText } from "@/components/animated-text"
import { GlitchText } from "@/components/glitch-text"
import { AnimatedFormField } from "@/components/animated-form-field"
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Twitter,
  Linkedin,
  Github,
  MessageSquare,
  Calendar,
  Zap,
} from "lucide-react"
import Link from "next/link"

const services = [
  { value: "ai-agents", label: "AI Agent Development" },
  { value: "automation", label: "Process Automation" },
  { value: "creative", label: "Creative Automation" },
  { value: "consulting", label: "AI Strategy Consulting" },
  { value: "custom", label: "Custom Solution" },
]

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Get in touch via email",
    value: "hello@nexa-agents.com",
    action: "mailto:hello@nexa-agents.com",
    color: "primary",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567",
    color: "secondary",
  },
  {
    icon: Calendar,
    title: "Schedule Meeting",
    description: "Book a consultation",
    value: "30-min free consultation",
    action: "/schedule",
    color: "accent",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our AI assistant",
    value: "Available 24/7",
    action: "#chat",
    color: "primary",
  },
]

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/nexaagents", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/nexa-agents", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/nexa-agents", label: "GitHub" },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      })
    }, 3000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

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
                <Send className="w-4 h-4 mr-2" />
                Get In Touch
              </Badge>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
              <span className="block text-balance">
                <AnimatedText text="Let's Build Your" delay={300} />
              </span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                <GlitchText text="AI Solution Together" className="animate-glow" />
              </span>
            </h1>

            <div className="mt-6 max-w-3xl mx-auto">
              <AnimatedText
                text="Ready to transform your business with AI? Get in touch with our team of experts and let's discuss how we can help you achieve your automation goals."
                className="text-lg leading-8 text-muted-foreground text-balance"
                delay={2000}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Multiple Ways to Connect</h2>
            <p className="mt-4 text-lg text-muted-foreground">Choose the method that works best for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card
                key={method.title}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 group hover:scale-105 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link href={method.action} className="block">
                  <div className="flex justify-center mb-4">
                    <div
                      className={`p-4 rounded-xl bg-${method.color}/10 group-hover:bg-${method.color}/20 transition-colors`}
                    >
                      <method.icon className={`h-6 w-6 text-${method.color}`} />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                  <p className={`text-sm font-medium text-${method.color}`}>{method.value}</p>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="p-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-full bg-green-100 dark:bg-green-900/20">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Message Sent Successfully!</h3>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <AnimatedFormField
                        id="name"
                        label="Full Name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(value) => handleInputChange("name", value)}
                        required
                      />
                      <AnimatedFormField
                        id="email"
                        label="Email Address"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(value) => handleInputChange("email", value)}
                        required
                      />
                    </div>

                    <AnimatedFormField
                      id="company"
                      label="Company Name"
                      type="text"
                      placeholder="Your Company Inc."
                      value={formData.company}
                      onChange={(value) => handleInputChange("company", value)}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Service Interest *</label>
                        <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                          <SelectTrigger className="transition-all duration-300 focus:ring-2 focus:ring-primary/50">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service.value} value={service.value}>
                                {service.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Project Budget</label>
                        <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                          <SelectTrigger className="transition-all duration-300 focus:ring-2 focus:ring-primary/50">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="under-10k">Under $10,000</SelectItem>
                            <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                            <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                            <SelectItem value="over-100k">Over $100,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <AnimatedFormField
                      id="message"
                      label="Project Details"
                      type="textarea"
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                      value={formData.message}
                      onChange={(value) => handleInputChange("message", value)}
                      required
                      rows={5}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full animate-glow hover:scale-105 transition-transform"
                    >
                      {isSubmitting ? (
                        <>
                          <Zap className="mr-2 h-4 w-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="p-8">
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Office Location</h4>
                      <p className="text-sm text-muted-foreground">
                        123 AI Innovation Drive
                        <br />
                        Tech Valley, CA 94000
                        <br />
                        United States
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-lg bg-secondary/10">
                      <Clock className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Business Hours</h4>
                      <p className="text-sm text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM PST
                        <br />
                        Saturday: 10:00 AM - 4:00 PM PST
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-medium">Email Support</h4>
                      <p className="text-sm text-muted-foreground">
                        General: hello@nexa-agents.com
                        <br />
                        Support: support@nexa-agents.com
                        <br />
                        Careers: careers@nexa-agents.com
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-8">
                <h3 className="text-xl font-semibold mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.label}
                      href={social.href}
                      className="p-3 rounded-lg bg-muted hover:bg-primary/10 transition-colors group"
                    >
                      <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="sr-only">{social.label}</span>
                    </Link>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Stay updated with our latest AI innovations and industry insights.
                </p>
              </Card>

              {/* Map Placeholder */}
              <Card className="p-8">
                <h3 className="text-xl font-semibold mb-6">Find Us</h3>
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">123 AI Innovation Drive, Tech Valley, CA</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-muted-foreground">Quick answers to common questions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <h3 className="font-semibold mb-2">How long does a typical AI project take?</h3>
              <p className="text-sm text-muted-foreground">
                Project timelines vary based on complexity, but most AI agent implementations take 6-12 weeks from
                discovery to deployment.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Do you provide ongoing support?</h3>
              <p className="text-sm text-muted-foreground">
                Yes, we offer comprehensive support packages including monitoring, optimization, and feature updates for
                all our AI solutions.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold mb-2">What industries do you work with?</h3>
              <p className="text-sm text-muted-foreground">
                We work across all industries including healthcare, finance, e-commerce, real estate, and more. Our AI
                solutions are adaptable to any business need.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-semibold mb-2">Can you integrate with existing systems?</h3>
              <p className="text-sm text-muted-foreground">
                Absolutely. Our AI agents are designed to seamlessly integrate with your existing tools, databases, and
                workflows without disruption.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </LayoutWrapper>
  )
}
