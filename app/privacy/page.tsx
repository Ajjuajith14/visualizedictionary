"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Shield, Mail, Globe } from "lucide-react"
import Footer from "@/components/footer"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" asChild className="rounded-xl hover:bg-muted  hover:text-primary font-medium px-4">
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
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-foreground tracking-tight">Privacy Policy</h1>
            <p className="text-muted-foreground font-medium">
              Effective Date: August 27, 2025
            </p>
          </div>

          <Card className="shadow-2xl rounded-3xl border-border/50 bg-card overflow-hidden">
            <CardContent className="p-8 md:p-12 space-y-10">
              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  VisualizeDictionary.com ("we", "our", or "us") provides an online educational tool that helps learners discover
                  word meanings, examples, and AI-generated images. We respect your privacy and are committed to protecting your personal data.
                </p>
              </div>

              <div className="grid gap-12">
                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">1. Information We Collect</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      <strong className="text-foreground">Information you provide:</strong> When you submit feedback or contact us, we may collect
                      your name, email, and message.
                    </p>
                    <p>
                      <strong className="text-foreground">Automatically collected information:</strong> We may collect technical details (such as IP
                      address, browser type, and device information) for site performance and analytics.
                    </p>
                    <p>
                      <strong className="text-foreground">Usage data:</strong> We may store the words you search for, to improve the service and
                      prevent abuse.
                    </p>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">2. How We Use Your Information</h2>
                  <ul className="grid gap-3 text-muted-foreground leading-relaxed">
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> To provide definitions, examples, and images for your word searches.</li>
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> To improve our service and make the site more useful.</li>
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> To respond to your messages or feedback.</li>
                    <li className="flex gap-3"><div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" /> To maintain site security and prevent misuse.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">3. Children's Privacy</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>Our site is intended as an educational tool for young learners. We do not knowingly collect personal information from children under 13 without parental consent.</p>
                    <p>Parents/guardians are responsible for supervising their child's activity. We are not responsible if children search for inappropriate content on the site.</p>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-serif font-medium text-foreground">4. Contact Us</h2>
                  <div className="bg-muted/50 rounded-2xl p-6 space-y-4">
                    <p className="text-muted-foreground">If you have any questions about this Privacy Policy, please contact us at:</p>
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
