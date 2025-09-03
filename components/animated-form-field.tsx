"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface AnimatedFormFieldProps {
  id: string
  label: string
  type?: "text" | "email" | "textarea"
  placeholder?: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  rows?: number
  className?: string
}

export function AnimatedFormField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  rows = 3,
  className,
}: AnimatedFormFieldProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [hasValue, setHasValue] = useState(false)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleBlur = () => {
    setIsFocused(false)
    setHasValue(value.length > 0)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value)
    setHasValue(e.target.value.length > 0)
  }

  const isFloating = isFocused || hasValue || value.length > 0

  return (
    <div className={cn("relative", className)}>
      <motion.div
        className="absolute inset-0 rounded-md opacity-0"
        style={{
          background: "linear-gradient(45deg, rgba(0,229,255,0.1), rgba(255,0,255,0.1), rgba(255,214,0,0.1))",
          backgroundSize: "200% 200%",
        }}
        animate={
          isFocused
            ? {
                opacity: [0, 0.5, 0.3],
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }
            : { opacity: 0 }
        }
        transition={{
          opacity: { duration: 0.3 },
          backgroundPosition: { duration: 2, repeat: Number.POSITIVE_INFINITY },
        }}
      />

      <motion.div
        className="absolute left-3 pointer-events-none z-10"
        animate={{
          y: isFloating ? -10 : 12,
          scale: isFloating ? 0.85 : 1,
          color: isFocused ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <Label htmlFor={id} className="bg-background px-1">
          {label} {required && "*"}
        </Label>
      </motion.div>

      {type === "textarea" ? (
        <Textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          id={id}
          placeholder={isFloating ? placeholder : ""}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          rows={rows}
          className={cn(
            "relative z-20 pt-6 transition-all duration-300",
            isFocused && "ring-2 ring-primary/50 border-primary/50 shadow-lg shadow-primary/10",
          )}
        />
      ) : (
        <Input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          id={id}
          type={type}
          placeholder={isFloating ? placeholder : ""}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          className={cn(
            "relative z-20 h-12 pt-2 transition-all duration-300",
            isFocused && "ring-2 ring-primary/50 border-primary/50 shadow-lg shadow-primary/10",
          )}
        />
      )}

      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent"
        initial={{ width: 0 }}
        animate={{ width: isFocused ? "100%" : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  )
}
