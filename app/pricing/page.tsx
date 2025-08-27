"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Crown, Zap, ArrowLeft, Star } from "lucide-react"
import { toast } from "sonner"

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleUpgrade = async (plan: "monthly" | "yearly") => {
    setLoading(plan)

    // Simulate processing
    setTimeout(() => {
      toast.success("Coming Soon!", {
        description: `Pro ${plan} plan will be available soon. Stay tuned!`,
        duration: 4000,
      })
      setLoading(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Simple Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2 font-playful">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-6xl font-bold font-playful leading-tight">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Learning Plan
              </span>
            </h1>

            <p className="text-xl text-gray-600 font-playful max-w-3xl mx-auto">
              Start with unlimited free searches, or upgrade to Pro for premium features and priority support!
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <Card className="relative shadow-xl rounded-3xl border-2 border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader className="text-center p-8">
                <div className="flex justify-center mb-4">
                  <Zap className="w-12 h-12 text-blue-500" />
                </div>
                <CardTitle className="text-2xl font-playful text-blue-700">Free Plan</CardTitle>
                <CardDescription className="font-playful text-blue-600">Perfect for getting started</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-blue-700">$0</span>
                  <span className="text-gray-500 font-playful">/month</span>
                </div>
                <Badge className="mt-2 bg-blue-100 text-blue-700">Always Free</Badge>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Unlimited searches</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">AI-generated definitions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Beautiful visual illustrations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Pronunciation guides</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Example sentences</span>
                  </li>
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-2xl border-2 border-blue-300 text-blue-600 hover:bg-blue-50 font-playful py-6 bg-transparent"
                >
                  <Link href="/">Start Learning Free</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pro Monthly */}
            <Card className="relative shadow-xl rounded-3xl border-2 border-purple-200 bg-white/90 backdrop-blur-sm transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 font-playful">
                  Most Popular
                </Badge>
              </div>
              <CardHeader className="text-center p-8">
                <div className="flex justify-center mb-4">
                  <Crown className="w-12 h-12 text-purple-500" />
                </div>
                <CardTitle className="text-2xl font-playful text-purple-700">Pro Monthly</CardTitle>
                <CardDescription className="font-playful text-purple-600">For serious learners</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-purple-700">$9</span>
                  <span className="text-gray-500 font-playful">/month</span>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful font-semibold">Everything in Free</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Priority image generation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Advanced AI responses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Search history & favorites</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Premium support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Ad-free experience</span>
                  </li>
                </ul>
                <Button
                  onClick={() => handleUpgrade("monthly")}
                  disabled={loading === "monthly"}
                  className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 font-playful py-6 shadow-lg"
                >
                  {loading === "monthly" ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    "Upgrade to Pro Monthly"
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Pro Yearly */}
            <Card className="relative shadow-xl rounded-3xl border-2 border-green-200 bg-white/90 backdrop-blur-sm">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-1 font-playful">
                  Best Value
                </Badge>
              </div>
              <CardHeader className="text-center p-8">
                <div className="flex justify-center mb-4">
                  <Star className="w-12 h-12 text-green-500" />
                </div>
                <CardTitle className="text-2xl font-playful text-green-700">Pro Yearly</CardTitle>
                <CardDescription className="font-playful text-green-600">Save 17% with annual billing</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-green-700">$90</span>
                  <span className="text-gray-500 font-playful">/year</span>
                </div>
                <p className="text-sm text-green-600 font-playful mt-2">That's just $7.50/month!</p>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful font-semibold">Everything in Pro Monthly</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Save $18 per year</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Priority customer support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Early access to new features</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Annual learning reports</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="font-playful">Exclusive content access</span>
                  </li>
                </ul>
                <Button
                  onClick={() => handleUpgrade("yearly")}
                  disabled={loading === "yearly"}
                  variant="outline"
                  className="w-full rounded-2xl border-2 border-green-300 text-green-600 hover:bg-green-50 font-playful py-6"
                >
                  {loading === "yearly" ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </div>
                  ) : (
                    "Upgrade to Pro Yearly"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mt-20 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-playful text-center text-gray-800 mb-12">
              Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6 rounded-2xl border-2 border-blue-200 bg-blue-50">
                <h3 className="font-bold font-playful text-blue-700 mb-2">Is the free plan really free?</h3>
                <p className="text-blue-600 font-playful">
                  Yes! Our free plan gives you unlimited access to all core features including AI definitions and visual
                  illustrations.
                </p>
              </Card>

              <Card className="p-6 rounded-2xl border-2 border-purple-200 bg-purple-50">
                <h3 className="font-bold font-playful text-purple-700 mb-2">Can I cancel anytime?</h3>
                <p className="text-purple-600 font-playful">
                  Yes! You can cancel your Pro subscription at any time. You'll continue to have Pro access until the
                  end of your billing period.
                </p>
              </Card>

              <Card className="p-6 rounded-2xl border-2 border-green-200 bg-green-50">
                <h3 className="font-bold font-playful text-green-700 mb-2">What's included in Pro?</h3>
                <p className="text-green-600 font-playful">
                  Pro includes priority image generation, advanced AI responses, search history, premium support, and an
                  ad-free experience.
                </p>
              </Card>

              <Card className="p-6 rounded-2xl border-2 border-pink-200 bg-pink-50">
                <h3 className="font-bold font-playful text-pink-700 mb-2">Is the content safe for kids?</h3>
                <p className="text-pink-600 font-playful">
                  All content is carefully curated and age-appropriate. Our AI is trained to provide educational,
                  child-friendly explanations and visuals.
                </p>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <Card className="max-w-2xl mx-auto p-8 rounded-3xl border-2 border-gradient bg-gradient-to-r from-blue-50 to-purple-50">
              <h3 className="text-2xl font-bold font-playful text-gray-800 mb-4">
                Ready to Supercharge Your Learning?
              </h3>
              <p className="text-gray-600 font-playful mb-6">
                Join thousands of students already expanding their vocabulary with AI-powered visual learning!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 font-playful"
                >
                  <Link href="/">Start Learning Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="font-playful bg-transparent">
                  <Link href="/contact">Have Questions?</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
