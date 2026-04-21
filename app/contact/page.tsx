"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mascot } from "@/components/ui/mascot"
import { ArrowLeft, Mail, MessageCircle, Heart, CheckCircle, Sparkles } from 'lucide-react'
import { toast } from "sonner"
import { apiFetch } from "@/lib/api-client"
import Footer from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all fields")
      return
    }

    setLoading(true)
    try {
      const response = await apiFetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message")
      }

      setSubmitted(true)
      toast.success("Message sent successfully! 🎉", {
        description: "We've received your message and will respond soon!",
      })

      // Reset form
      setFormData({
        name: "",
        email: "",
        message: "",
      })
    } catch (error: any) {
      toast.error("Failed to send message", {
        description: error.message || "Please try again later",
      })
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <Button variant="ghost" asChild className="rounded-xl hover:bg-muted hover:text-primary font-medium px-4">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </header>

        <main className="container mx-auto px-4 py-24 flex items-center justify-center">
          <Card className="w-full max-w-md shadow-2xl rounded-3xl border-border/50 bg-card">
            <CardContent className="p-10 text-center space-y-8">
              <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-serif font-medium text-foreground">Message Sent!</h2>
                <p className="text-muted-foreground">
                  Thank you for reaching out. We’ve received your message and will get back to you soon.
                </p>
              </div>
              <div className="space-y-4 pt-4">
                <Button asChild className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 h-12 shadow-lg shadow-primary/20 transition-all duration-300">
                  <Link href="/">Continue Learning</Link>
                </Button>
                <Button 
                  variant="ghost" 
                  onClick={() => setSubmitted(false)}
                  className="w-full rounded-xl text-muted-foreground hover:text-foreground h-12"
                >
                  Send Another Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" asChild className="rounded-xl hover:bg-muted hover:text-primary font-medium px-4">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20 space-y-24">
        {/* Hero Section */}
        <div className="text-center space-y-8 max-w-3xl mx-auto">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2">
            <Mail className="h-8 w-8" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-serif font-medium text-foreground tracking-tight">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
              Have questions, suggestions, or just want to say hi? We’d love to hear from you and help you on your learning journey.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-16 max-w-6xl mx-auto pb-20">
          {/* Contact Form */}
          <Card className="lg:col-span-3 shadow-2xl rounded-3xl border-border/50 bg-card overflow-hidden">
            <CardHeader className="bg-muted/30 p-8 border-b border-border/50">
              <CardTitle className="text-2xl font-serif font-medium text-foreground flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-primary" />
                Send us a message
              </CardTitle>
            </CardHeader>

            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">Your Name</label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 rounded-xl border-border/60 bg-muted/50 focus:bg-background transition-all"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">Email Address</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 rounded-xl border-border/60 bg-muted/50 focus:bg-background transition-all"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">Your Message</label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-xl border-border/60 bg-muted/50 focus:bg-background transition-all min-h-32 p-4"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-lg shadow-lg shadow-primary/20 transition-all duration-300"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </div>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-xl rounded-2xl border-border/50 bg-card overflow-hidden hover:border-primary/30 transition-colors">
              <CardContent className="p-8 space-y-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">Email Us</h3>
                  <p className="text-primary font-medium">meaningwithai@gmail.com</p>
                  <p className="text-sm text-muted-foreground pt-1">
                    We typically respond within 24 hours!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl rounded-2xl border-border/50 bg-card overflow-hidden hover:border-primary/30 transition-colors">
              <CardContent className="p-8 space-y-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-foreground">We Love Feedback</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your suggestions help us make Visualize Dictionary better for all learners. Every idea matters to us!
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl rounded-2xl border-border/50 bg-primary text-primary-foreground overflow-hidden shadow-primary/20">
              <CardContent className="p-8 space-y-6">
                <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-medium text-white">Our Mission</h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    Making learning visual and accessible for children everywhere. Together, we’re building a world where every word comes to life.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
