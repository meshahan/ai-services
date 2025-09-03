"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Mic, MicOff, Trash2, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "next-themes"
import { VoiceController } from "@/components/voice-controller"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  isStreaming?: boolean
}

function StreamingText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 30) // Fast streaming speed
      return () => clearTimeout(timer)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, onComplete])

  return <span>{displayedText}</span>
}

function renderMessageText(text: string) {
  // Simple markdown rendering for bold, italic, and links
  const rendered = text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(
      /\[([^\]]+)\]$$([^)]+)$$/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-cyan-300 underline">$1</a>',
    )

  return <span dangerouslySetInnerHTML={{ __html: rendered }} />
}

const knowledgeBase = [
  // Core Nexa Agents Q&A
  {
    question: "What does Nexa Agents specialize in?",
    answer:
      "We specialize in building **AI Agents**, automation workflows, and creative design services such as graphics, logos, thumbnails, and video generation. [Learn more about our services](/services)",
  },
  {
    question: "What is an AI Agent in simple terms?",
    answer:
      "An AI Agent is like a smart digital assistant that can understand tasks, make decisions, and perform actions automatically.",
  },
  {
    question: "Do you create custom AI Agents?",
    answer:
      "Yes, we build custom AI Agents tailored to specific business needs using OpenAI Agent SDK, Google SDK, crewAI, and n8n automation.",
  },
  {
    question: "Can your AI Agents integrate with WhatsApp?",
    answer: "Yes, we can connect AI Agents with WhatsApp, Telegram, Slack, and other communication platforms.",
  },
  {
    question: "What is crewAI?",
    answer: "crewAI is a framework for coordinating multiple AI Agents to work together on complex tasks.",
  },
  {
    question: "Do you use OpenAI SDK?",
    answer:
      "Yes, OpenAI Agent SDK is one of our main tools for building intelligent agents with natural language understanding.",
  },
  {
    question: "Can you explain n8n automation?",
    answer:
      "n8n is a workflow automation platform that connects apps and services. We use it to automate processes with AI Agents.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We work with clients across finance, healthcare, e-commerce, oil and gas, education, and creative industries.",
  },
  {
    question: "Do you offer branding services?",
    answer: "Yes, we provide branding services including logo design, digital assets, and visual identity systems.",
  },
  {
    question: "Can AI Agents replace human employees?",
    answer:
      "Not exactly. AI Agents are designed to support humans by automating repetitive tasks, freeing up time for more creative or strategic work.",
  },
  {
    question: "How long does it take to build an AI Agent?",
    answer:
      "It depends on complexity. Simple agents can be built in a few days, while advanced multi-agent systems may take several weeks.",
  },
  {
    question: "Do you provide support after project delivery?",
    answer: "Yes, we offer ongoing support, maintenance, and updates for all our AI solutions and creative projects.",
  },
  {
    question: "Can you create YouTube thumbnails?",
    answer: "Yes, we design professional and eye-catching YouTube thumbnails optimized for engagement.",
  },
  {
    question: "Do you make videos?",
    answer: "Yes, we generate AI-powered videos including promotional videos, explainers, and social media clips.",
  },
  {
    question: "What is Google SDK used for?",
    answer:
      "Google SDK allows us to integrate AI Agents with Google services like Gmail, Sheets, Drive, and APIs for automation.",
  },
  {
    question: "Do you build websites too?",
    answer: "Yes, we build modern websites with AI-enhanced features, chatbots, and automation workflows.",
  },
  {
    question: "How do you price your services?",
    answer:
      "Our pricing is based on the scope and complexity of each project. We provide flexible packages and custom quotes.",
  },
  {
    question: "Can AI Agents answer customer questions?",
    answer: "Yes, AI Agents can be trained to handle FAQs, provide support, and assist customers in real-time.",
  },
  {
    question: "Do you integrate chatbots?",
    answer: "Yes, we design and deploy chatbots powered by AI Agents for websites, apps, and messaging platforms.",
  },
  {
    question: "What is your design style?",
    answer: "Our design style is modern, bold, and visually appealing, with a focus on clarity and user engagement.",
  },
  {
    question: "Can your AI Agents handle multiple languages?",
    answer: "Yes, we can build AI Agents that understand and respond in multiple languages depending on your needs.",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we provide free initial consultations to understand your requirements before starting a project.",
  },
  {
    question: "What platforms can you connect to with n8n?",
    answer: "We can connect to over 200 apps and services, including CRMs, email, cloud storage, and databases.",
  },
  {
    question: "Do you offer social media content design?",
    answer: "Yes, we create graphics, videos, and thumbnails optimized for social media engagement.",
  },
  {
    question: "Can you automate email workflows?",
    answer: "Yes, we build AI-driven automation for reading, responding, and routing emails intelligently.",
  },
  // Additional Services Q&A
  {
    question: "Can you build AI-powered chatbots?",
    answer:
      "Yes, we create intelligent chatbots for websites, apps, and messaging platforms that can answer questions and perform tasks.",
  },
  {
    question: "Do you design business cards?",
    answer: "Yes, we design modern business cards aligned with your brand identity.",
  },
  {
    question: "Do you integrate payment gateways?",
    answer: "Yes, we integrate secure payment systems into websites and apps.",
  },
  {
    question: "Can AI Agents process invoices?",
    answer: "Yes, AI Agents can scan, read, and process invoices automatically.",
  },
  {
    question: "Do you create infographic designs?",
    answer: "Yes, we design clear and engaging infographics for data visualization.",
  },
  {
    question: "Can AI Agents schedule meetings?",
    answer: "Yes, we can build agents that integrate with calendars to schedule and manage meetings.",
  },
  {
    question: "Do you provide cloud integration?",
    answer: "Yes, we integrate AI Agents with cloud services like AWS, Google Cloud, and Azure.",
  },
  {
    question: "Do you create product demo videos?",
    answer: "Yes, we produce AI-generated demo videos to showcase products or services.",
  },
  {
    question: "Do you design mobile-friendly websites?",
    answer: "Yes, all our websites are responsive and optimized for mobile devices.",
  },
  {
    question: "Can AI Agents connect with databases?",
    answer: "Yes, AI Agents can connect with SQL and NoSQL databases for data handling.",
  },
  {
    question: "Do you design presentation templates?",
    answer: "Yes, we design branded presentation templates in PowerPoint, Keynote, or Google Slides.",
  },
  {
    question: "Can AI Agents manage CRM leads?",
    answer: "Yes, they can automatically update, score, and manage leads in CRM systems.",
  },
  {
    question: "Do you provide data visualization services?",
    answer: "Yes, we create dashboards, charts, and visuals for data-driven decision-making.",
  },
  {
    question: "Do you create social media ads?",
    answer: "Yes, we design high-impact graphics and videos for social media advertising.",
  },
  {
    question: "Can AI Agents send notifications?",
    answer: "Yes, AI Agents can send real-time notifications via email, SMS, or chat apps.",
  },
  {
    question: "Do you build AI voice assistants?",
    answer: "Yes, we build voice-enabled AI assistants for apps, websites, and smart devices.",
  },
  {
    question: "Do you provide UX/UI design?",
    answer: "Yes, we design intuitive and modern interfaces for web and mobile apps.",
  },
  {
    question: "Can you integrate chatbots with websites?",
    answer: "Yes, we can embed AI chatbots directly into websites with custom styling.",
  },
  {
    question: "Do you build AI recommendation engines?",
    answer: "Yes, we create recommendation systems for ecommerce and content platforms.",
  },
  {
    question: "Can AI Agents transcribe audio?",
    answer: "Yes, AI Agents can convert audio to text and summarize conversations.",
  },
  {
    question: "Do you provide video editing?",
    answer: "Yes, we offer AI-assisted video editing for promotional and social media content.",
  },
  {
    question: "Do you build dashboards?",
    answer: "Yes, we design AI-powered dashboards for real-time monitoring and insights.",
  },
  {
    question: "Do you automate lead generation?",
    answer: "Yes, we create automation flows that capture and nurture leads automatically.",
  },
  {
    question: "Do you provide SEO-optimized content?",
    answer: "Yes, we generate content optimized for search engine visibility.",
  },
  {
    question: "Can AI Agents monitor social media?",
    answer: "Yes, AI Agents can track mentions, comments, and trends on social media platforms.",
  },
  {
    question: "Do you create landing pages?",
    answer: "Yes, we design high-converting landing pages for campaigns and products.",
  },
  {
    question: "Can you integrate AI with ERP systems?",
    answer: "Yes, we can connect AI Agents with ERP platforms to optimize workflows.",
  },
  {
    question: "Do you build AI-powered forms?",
    answer: "Yes, we create smart forms that validate, process, and automate data collection.",
  },
  {
    question: "Do you automate HR workflows?",
    answer: "Yes, we design AI and automation flows for leave requests, onboarding, and payroll.",
  },
  {
    question: "Do you provide AI model training?",
    answer: "Yes, we can fine-tune AI models based on your specific datasets.",
  },
  {
    question: "Do you create AI-driven chat support?",
    answer: "Yes, we build AI chat support systems for websites and applications.",
  },
  {
    question: "Do you integrate with Slack?",
    answer: "Yes, we integrate AI Agents with Slack for team communication and automation.",
  },
  {
    question: "Do you offer white-label services?",
    answer: "Yes, we provide white-label AI and design services for agencies and resellers.",
  },
  {
    question: "Can AI Agents summarize documents?",
    answer: "Yes, they can read, analyze, and generate summaries from documents.",
  },
  {
    question: "Do you integrate with Google Drive?",
    answer: "Yes, we can connect AI Agents to Google Drive for document handling.",
  },
  {
    question: "Do you build AI email assistants?",
    answer: "Yes, we build AI-powered assistants to draft, organize, and send emails.",
  },
]

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
  const [autoSpeakMessageId, setAutoSpeakMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()

  const welcomeMessage: Message = {
    id: "welcome",
    text: "👋 Hi, I'm **Nexa AI Assistant**. How can I help you today? I can answer questions about our AI agents, automation services, pricing, and more!",
    isUser: false,
    timestamp: new Date(),
  }

  useEffect(() => {
    const savedMessages = localStorage.getItem("nexa-chat-messages")
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    } else {
      setMessages([welcomeMessage])
      setAutoSpeakMessageId("welcome")
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    localStorage.setItem("nexa-chat-messages", JSON.stringify(messages))
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue)
      const aiMessageId = (Date.now() + 1).toString()
      const aiMessage: Message = {
        id: aiMessageId,
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
        isStreaming: true,
      }
      setMessages((prev) => [...prev, aiMessage])
      setStreamingMessageId(aiMessageId)
      setAutoSpeakMessageId(aiMessageId)
      setIsTyping(false)
    }, 1000)
  }

  const handleStreamingComplete = (messageId: string) => {
    setStreamingMessageId(null)
  }

  const generateAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()

    const exactMatch = knowledgeBase.find((item) =>
      lowerInput.includes(item.question.toLowerCase().replace(/[?]/g, "")),
    )

    if (exactMatch) {
      return exactMatch.answer
    }

    for (const item of knowledgeBase) {
      const keywords = item.question.toLowerCase().split(" ")
      const matchCount = keywords.filter((keyword) => keyword.length > 3 && lowerInput.includes(keyword)).length

      if (matchCount >= 2) {
        return item.answer
      }
    }

    if (lowerInput.includes("service") || lowerInput.includes("what do you do")) {
      return "We specialize in **AI Agent Development**, **Process Automation** with n8n, **Creative Automation**, and **AI Strategy Consulting**. Our agents can handle customer service, content creation, data processing, and complex workflows. [View our services](/services) or ask me about any specific service!"
    }

    if (lowerInput.includes("price") || lowerInput.includes("cost") || lowerInput.includes("pricing")) {
      return "Our pricing varies based on complexity:\n\n• **AI Agent Development**: Starting at $2,500\n• **Process Automation**: From $1,500\n• **Creative Automation**: From $1,000\n\nWe also offer custom enterprise solutions. [Contact us](/contact) for a personalized quote!"
    }

    if (lowerInput.includes("portfolio") || lowerInput.includes("example") || lowerInput.includes("case study")) {
      return "We've built AI agents for customer service automation, financial data processing, social media management, and creative content generation. Check out our Portfolio page to see detailed case studies with measurable results. Which industry interests you most?"
    }

    if (lowerInput.includes("contact") || lowerInput.includes("talk") || lowerInput.includes("meeting")) {
      return "I'd love to connect you with our team! You can reach us through our Contact page, email us at hello@nexaagents.com, or schedule a free consultation. What's the best way to reach you?"
    }

    if (lowerInput.includes("demo") || lowerInput.includes("try") || lowerInput.includes("test")) {
      return "Great question! This chat itself is powered by our AI technology. We can build custom demos for your specific use case. What kind of AI agent would be most valuable for your business?"
    }

    if (lowerInput.includes("ai agent") || lowerInput.includes("automation")) {
      return "AI Agents are smart digital assistants that can understand tasks, make decisions, and perform actions automatically. We build custom agents using OpenAI SDK, Google SDK, crewAI, and n8n automation. What specific automation challenge are you looking to solve?"
    }

    if (
      lowerInput.includes("design") ||
      lowerInput.includes("creative") ||
      lowerInput.includes("logo") ||
      lowerInput.includes("video")
    ) {
      return "We offer comprehensive creative services including logo design, video generation, thumbnails, infographics, and brand identity systems. Our AI-powered creative automation can produce high-quality designs efficiently. What type of creative work do you need?"
    }

    return "That's an interesting question! I can help you with information about our **AI services**, **pricing**, **portfolio examples**, or connect you with our team. Feel free to ask about AI agents, automation, creative services, or [schedule a consultation](/contact)!"
  }

  const toggleVoiceMode = () => {
    setIsListening(!isListening)
    // Voice recognition would be implemented here
  }

  const clearChat = () => {
    setMessages([welcomeMessage])
    localStorage.removeItem("nexa-chat-messages")
  }

  const quickReplies = ["What services do you offer?", "Show me pricing", "View portfolio", "Schedule consultation"]

  return (
    <>
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative w-16 h-16 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-full shadow-lg flex items-center justify-center text-white overflow-hidden"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              "0 0 20px rgba(6, 182, 212, 0.4)",
              "0 0 40px rgba(139, 92, 246, 0.6)",
              "0 0 20px rgba(6, 182, 212, 0.4)",
            ],
          }}
          transition={{
            boxShadow: {
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-50"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <MessageCircle className="w-8 h-8 relative z-10" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-background/95 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
            style={{
              background:
                theme === "dark"
                  ? "linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)"
                  : "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)",
            }}
          >
            <div className="p-4 border-b border-border/50 bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-violet-600/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    NEXA
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-foreground">Nexa AI Assistant</h3>
                    <p className="text-xs text-muted-foreground">Powered by advanced AI</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="h-8 w-8 p-0"
                  >
                    {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearChat} className="h-8 w-8 p-0">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-8 w-8 p-0">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.isUser ? "justify-end" : "justify-start"}`}
                >
                  {!message.isUser && (
                    <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl ${
                      message.isUser
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-md"
                        : "bg-muted/80 text-foreground rounded-bl-md border border-border/30"
                    }`}
                  >
                    <div className="text-sm">
                      {message.isStreaming && streamingMessageId === message.id ? (
                        <StreamingText text={message.text} onComplete={() => handleStreamingComplete(message.id)} />
                      ) : (
                        renderMessageText(message.text)
                      )}
                    </div>
                    {!message.isUser && !message.isStreaming && (
                      <div className="mt-2 flex justify-end">
                        <VoiceController
                          text={message.text}
                          autoSpeak={autoSpeakMessageId === message.id}
                          onSpeakEnd={() => setAutoSpeakMessageId(null)}
                          className="opacity-60 hover:opacity-100 transition-opacity"
                        />
                      </div>
                    )}
                  </div>
                  {message.isUser && (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      U
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex gap-3 justify-start"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    AI
                  </div>
                  <div className="bg-muted/80 p-3 rounded-2xl rounded-bl-md border border-border/30">
                    <div className="flex space-x-1">
                      <motion.div
                        className="w-2 h-2 bg-cyan-500 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-500 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-violet-500 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {messages.length === 1 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2 px-2"
                >
                  {quickReplies.map((reply, index) => (
                    <motion.button
                      key={reply}
                      onClick={() => setInputValue(reply)}
                      className="px-3 py-2 text-xs bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-full text-foreground hover:from-cyan-500/20 hover:to-blue-600/20 transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {reply}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-border/50 bg-gradient-to-r from-background/50 to-background/80">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask about our AI services..."
                  className="flex-1 bg-background/50 border-border/50 focus:border-cyan-500/50 focus:ring-cyan-500/20 rounded-xl"
                />
                <Button
                  onClick={toggleVoiceMode}
                  variant="outline"
                  size="sm"
                  className={`p-2 rounded-xl ${isListening ? "bg-red-500 text-white border-red-500" : "border-border/50"}`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl"
                  disabled={!inputValue.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
