"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Sparkles, Heart, Zap, Users, Globe, BookOpen, Target, Award, Lightbulb } from "lucide-react"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header handled by root layout or navbar component if imported, but this page has its own header. Updating it. */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" asChild className="rounded-xl hover:bg-muted hover:text-primary font-medium px-4">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Link
            href="/"
            className="text-2xl font-serif font-medium text-foreground tracking-tight"
          >
            Visual Dictionary
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20 space-y-32">
        {/* Hero Section */}
        <section className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2">
            <BookOpen className="h-8 w-8" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-foreground tracking-tight leading-[1.1]">
              About <span className="text-primary italic">Visual Dictionary</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're revolutionizing how children learn vocabulary by combining the power of artificial intelligence with
              sophisticated visual storytelling.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-widest uppercase">
              <Target className="w-4 h-4" />
              Our Mission
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-medium text-foreground leading-[1.1]">Making Learning <span className="italic">Visual</span> & Intuitive</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every child learns differently. We believe that combining words with stunning AI-generated images creates
              powerful memory connections that traditional text-only dictionaries simply can't match.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to transform vocabulary learning from a boring chore into an exciting visual adventure. We want every child
              to fall in love with language and expand their horizons naturally.
            </p>
          </div>
          <div className="grid gap-6">
            {[
              { icon: <Sparkles className="w-6 h-6" />, title: "AI-Powered Learning", text: "Cutting-edge AI generates child-friendly definitions and beautiful illustrations instantly." },
              { icon: <Heart className="w-6 h-6" />, title: "Made with Care", text: "Every feature is designed with children's learning needs and safety as our absolute priority." },
              { icon: <Zap className="w-6 h-6" />, title: "Instant Mastery", text: "Get comprehensive word explanations and visual aids in seconds, keeping young learners focused." }
            ].map((value, i) => (
              <Card key={i} className="p-8 rounded-[2rem] border-border/50 shadow-xl bg-card hover:border-primary/20 transition-all duration-300">
                <CardContent className="flex items-start gap-6 p-0">
                  <div className="p-4 bg-primary/10 text-primary rounded-2xl flex-shrink-0">
                    {value.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif font-medium text-xl text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {value.text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground tracking-tight">Why Choose Us?</h2>
            <p className="text-lg text-muted-foreground">
              We're not just another dictionary. We're a complete visual learning experience designed specifically for
              the next generation of minds.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: <BookOpen className="w-8 h-8" />, title: "Age-Appropriate", text: "All definitions and examples are carefully crafted to be understandable for children ages 6-18." },
              { icon: <Globe className="w-8 h-8" />, title: "Visual-First", text: "Beautiful images help children visualize abstract concepts, creating stronger memory anchors." },
              { icon: <Users className="w-8 h-8" />, title: "Student-Centric", text: "Designed specifically for homework help, test prep, and everyday vocabulary building." }
            ].map((feature, i) => (
              <Card key={i} className="p-10 rounded-[2.5rem] border-border/50 shadow-2xl bg-card hover:border-primary/30 transition-all duration-500">
                <CardContent className="space-y-6 p-0 text-center">
                  <div className="p-5 bg-muted/50 rounded-3xl w-fit mx-auto text-primary">
                    {feature.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif font-medium text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-10 py-20 bg-primary rounded-[3rem] text-primary-foreground shadow-2xl shadow-primary/20">
          <div className="space-y-4 max-w-3xl mx-auto px-6 font-serif">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight">Ready to Start Learning?</h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Join thousands of students already expanding their vocabulary with AI-powered visual discovery.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 justify-center px-6">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 h-16 px-10 text-lg rounded-2xl shadow-xl transition-all font-medium"
            >
              <Link href="/">Try It Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white text-primary h-16 px-10 text-lg rounded-2xl hover:bg-white/80 hover:text-primary transition-all font-medium backdrop-blur-sm"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
