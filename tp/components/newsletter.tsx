"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-12 md:py-16 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Get Travel Inspiration</h2>
        <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter for exclusive deals, travel tips, and destination guides delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="flex-1 relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground/60" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary-foreground text-primary placeholder:text-primary/50 outline-none focus:ring-2 focus:ring-primary-foreground/30"
            />
          </div>
          <Button
            type="submit"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-8"
          >
            Subscribe
          </Button>
        </form>

        {submitted && <p className="text-primary-foreground/90 mt-4">✓ Thanks for subscribing!</p>}
      </div>
    </section>
  )
}
