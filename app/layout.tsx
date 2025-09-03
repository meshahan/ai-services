import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { AccessibilityProvider } from "@/components/accessibility-provider"
import { Suspense } from "react"
import { EnhancedCursor } from "@/components/enhanced-cursor"
import { RoboticCursor } from "@/components/robotic-cursor"
import { FloatingChatbot } from "@/components/floating-chatbot"
import { MatrixBackground } from "@/components/matrix-background"
import { CircuitBoardBackground } from "@/components/circuit-board-background"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Nexa Agents - AI Agent Development & Creative Automation",
  description:
    "Building intelligent AI agent applications and creative automation solutions. From OpenAI SDK to n8n automation, we deliver cutting-edge AI-powered services.",
  keywords: ["AI Agents", "OpenAI SDK", "Creative Automation", "n8n", "crewAI", "AI Development"],
  authors: [{ name: "Nexa Agents" }],
  creator: "Nexa Agents",
  publisher: "Nexa Agents",
  generator: "v0.app",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexa-agents.com",
    title: "Nexa Agents - AI Agent Development & Creative Automation",
    description: "Building intelligent AI agent applications and creative automation solutions.",
    siteName: "Nexa Agents",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexa Agents - AI Agent Development & Creative Automation",
    description: "Building intelligent AI agent applications and creative automation solutions.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${inter.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Suspense fallback={<LoadingSkeleton type="hero" />}>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            <AccessibilityProvider>
              <MatrixBackground />
              <CircuitBoardBackground />
              <EnhancedCursor />
              <RoboticCursor />
              <main id="main-content">{children}</main>
              <FloatingChatbot />
            </AccessibilityProvider>
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
