"use client"

import { useState, useEffect, useRef } from "react"
import { Volume2, VolumeX, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface VoiceControllerProps {
  text: string
  onSpeakStart?: () => void
  onSpeakEnd?: () => void
  autoSpeak?: boolean
  className?: string
}

interface VoiceSettings {
  enabled: boolean
  rate: number
  pitch: number
  volume: number
  voice: string
}

export function VoiceController({
  text,
  onSpeakStart,
  onSpeakEnd,
  autoSpeak = false,
  className = "",
}: VoiceControllerProps) {
  const [isSupported, setIsSupported] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [settings, setSettings] = useState<VoiceSettings>({
    enabled: true,
    rate: 1.0,
    pitch: 1.0,
    volume: 0.8,
    voice: "",
  })

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setIsSupported(true)

      // Load saved settings
      const savedSettings = localStorage.getItem("nexa-voice-settings")
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings))
      }

      // Load available voices
      const loadVoices = () => {
        const availableVoices = speechSynthesis.getVoices()
        setVoices(availableVoices)

        // Set default voice to first English voice or first available
        if (availableVoices.length > 0 && !settings.voice) {
          const englishVoice =
            availableVoices.find(
              (voice) => voice.lang.startsWith("en") && voice.name.toLowerCase().includes("female"),
            ) ||
            availableVoices.find((voice) => voice.lang.startsWith("en")) ||
            availableVoices[0]

          setSettings((prev) => ({ ...prev, voice: englishVoice.name }))
        }
      }

      loadVoices()
      speechSynthesis.addEventListener("voiceschanged", loadVoices)

      return () => {
        speechSynthesis.removeEventListener("voiceschanged", loadVoices)
      }
    }
  }, [])

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem("nexa-voice-settings", JSON.stringify(settings))
  }, [settings])

  // Auto-speak functionality
  useEffect(() => {
    if (autoSpeak && settings.enabled && text && isSupported) {
      const timer = setTimeout(() => {
        speak(text)
      }, 500) // Small delay to ensure text is fully rendered

      return () => clearTimeout(timer)
    }
  }, [text, autoSpeak, settings.enabled, isSupported])

  const speak = (textToSpeak: string) => {
    if (!isSupported || !settings.enabled || !textToSpeak.trim()) return

    // Stop any current speech
    speechSynthesis.cancel()

    // Clean text for speech (remove markdown and HTML)
    const cleanText = textToSpeak
      .replace(/\*\*(.*?)\*\*/g, "$1") // Remove bold markdown
      .replace(/\*(.*?)\*/g, "$1") // Remove italic markdown
      .replace(/\[([^\]]+)\]$$[^)]+$$/g, "$1") // Remove links, keep text
      .replace(/<[^>]*>/g, "") // Remove HTML tags
      .replace(/[👋🤖]/gu, "") // Remove emojis
      .trim()

    if (!cleanText) return

    const utterance = new SpeechSynthesisUtterance(cleanText)
    utteranceRef.current = utterance

    // Apply voice settings
    utterance.rate = settings.rate
    utterance.pitch = settings.pitch
    utterance.volume = settings.volume

    // Set selected voice
    const selectedVoice = voices.find((voice) => voice.name === settings.voice)
    if (selectedVoice) {
      utterance.voice = selectedVoice
    }

    // Event handlers
    utterance.onstart = () => {
      setIsSpeaking(true)
      onSpeakStart?.()
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      onSpeakEnd?.()
      utteranceRef.current = null
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
      onSpeakEnd?.()
      utteranceRef.current = null
    }

    speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    speechSynthesis.cancel()
    setIsSpeaking(false)
    onSpeakEnd?.()
  }

  const toggleSpeaking = () => {
    if (isSpeaking) {
      stopSpeaking()
    } else {
      speak(text)
    }
  }

  const toggleEnabled = () => {
    setSettings((prev) => ({ ...prev, enabled: !prev.enabled }))
    if (isSpeaking) {
      stopSpeaking()
    }
  }

  if (!isSupported) return null

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleSpeaking}
        disabled={!text.trim()}
        className={`h-8 w-8 p-0 ${isSpeaking ? "text-cyan-500 animate-pulse" : ""}`}
        title={isSpeaking ? "Stop speaking" : "Read aloud"}
      >
        {settings.enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
      </Button>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" title="Voice settings">
            <Settings className="w-4 h-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-4" align="end">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Voice Settings</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleEnabled}
                className={settings.enabled ? "bg-cyan-500/10 border-cyan-500/20" : ""}
              >
                {settings.enabled ? "Enabled" : "Disabled"}
              </Button>
            </div>

            {settings.enabled && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Voice</label>
                  <Select
                    value={settings.voice}
                    onValueChange={(value) => setSettings((prev) => ({ ...prev, voice: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select voice" />
                    </SelectTrigger>
                    <SelectContent>
                      {voices.map((voice) => (
                        <SelectItem key={voice.name} value={voice.name}>
                          {voice.name} ({voice.lang})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Speed: {settings.rate.toFixed(1)}x</label>
                  <Slider
                    value={[settings.rate]}
                    onValueChange={([value]) => setSettings((prev) => ({ ...prev, rate: value }))}
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Pitch: {settings.pitch.toFixed(1)}</label>
                  <Slider
                    value={[settings.pitch]}
                    onValueChange={([value]) => setSettings((prev) => ({ ...prev, pitch: value }))}
                    min={0.5}
                    max={2.0}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Volume: {Math.round(settings.volume * 100)}%</label>
                  <Slider
                    value={[settings.volume]}
                    onValueChange={([value]) => setSettings((prev) => ({ ...prev, volume: value }))}
                    min={0}
                    max={1}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => speak("Hello! This is how I sound with the current settings.")}
                  className="w-full"
                >
                  Test Voice
                </Button>
              </>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
