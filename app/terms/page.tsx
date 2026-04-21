"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, FileText, Mail, Globe } from "lucide-react"
import Footer from "@/components/footer"

export default function TermsPage() {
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

      <main className="container mx-auto px-4 py-20 max-w-4xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2">
              <FileText className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-foreground tracking-tight">Terms & Conditions</h1>
            <p className="text-muted-foreground font-medium">
              Effective Date: August 27, 2025
            </p>
          </div>

          <Card className="shadow-2xl rounded-3xl border-border/50 bg-card overflow-hidden">
            <CardContent className="p-8 md:p-12 space-y-10">
              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed text-center">
                  Welcome to VisualizeDictionary.com. By using our website, you agree to the following terms and principles that govern our educational platform.
                </p>
              </div>

              <div className="grid gap-12">
                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">1. Purpose & Service</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    VisualizeDictionary.com is an educational tool that provides word meanings, examples, and AI-generated
                    images to help learners understand and remember vocabulary through visual associations.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">2. Content Disclaimer</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>The content provided (definitions, examples, images) is generated using Artificial Intelligence. While we strive for accuracy, the results may not always perfectly align with official educational standards.</p>
                    <p>The site may generate results for a wide variety of words. Parents and guardians are responsible for supervising children's activities and search terms on the platform.</p>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">3. Intellectual Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The platform design, branding, and original code belong to VisualizeDictionary.com. AI-generated assets may have separate usage limits determined by our service providers.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">4. Acceptable Use</h2>
                  <ul className="grid gap-3 text-muted-foreground leading-relaxed">
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> No use of the site for unlawful or harmful purposes.</li>
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> No automated scraping or disruptive activities.</li>
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> Content is for personal and educational use only.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">5. Contact Support</h2>
                  <div className="bg-primary/5 rounded-2xl p-6 space-y-4">
                    <p className="text-muted-foreground">For any legal or service inquiries, please reach out to us:</p>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 text-primary font-medium">
                        <Mail className="w-5 h-5" />
                        <span>meaningwithai@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground font-medium">
                        <Globe className="w-5 h-5" />
                        <span>https://visualizedictionary.com/</span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
