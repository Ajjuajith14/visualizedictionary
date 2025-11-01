"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, FileText, Mail, Globe } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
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

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <Card className="shadow-xl rounded-3xl border-2 border-purple-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <FileText className="w-12 h-12 text-purple-600" />
            </div>
            <CardTitle className="text-3xl font-bold font-playful text-purple-700">Terms & Conditions</CardTitle>
            <p className="text-gray-600 font-playful">
              Effective Date: August 27, 2025
              <br />
              Last Updated: August 27, 2025
            </p>
          </CardHeader>

          <CardContent className="prose prose-purple max-w-none p-8 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Welcome to VisualizeDictionary.com. By using our website, you agree to the following terms.
            </p>

            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">1. Purpose of the Site</h2>
                <p className="text-gray-700">
                  VisualizeDictionary.com is an educational tool that provides word meanings, examples, and AI-generated
                  images to help learners understand and remember words.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">2. Acceptable Use</h2>
                <p className="text-gray-700 mb-2">You agree not to:</p>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Use the site for unlawful or harmful purposes.</li>
                  <li>Attempt to disrupt, hack, or misuse the website.</li>
                  <li>Copy or republish content for commercial purposes without permission.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">3. Content Disclaimer</h2>
                <div className="space-y-2 text-gray-700">
                  <p>The content provided (definitions, examples, images) is generated using AI.</p>
                  <p>
                    We do not guarantee accuracy of results and they may not fully align with official dictionary
                    sources.
                  </p>
                  <p>Users should not rely solely on this site for critical educational or professional decisions.</p>
                  <p>
                    The site may generate results for adult or inappropriate words. We are not responsible if children
                    access such content; supervision is the responsibility of parents/guardians.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">4. Educational Use Only</h2>
                <p className="text-gray-700">
                  This website is provided for educational purposes only. It is not a certified or official dictionary.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">5. Intellectual Property</h2>
                <div className="space-y-2 text-gray-700">
                  <p>The website design, branding, and original content belong to VisualizeDictionary.com.</p>
                  <p>
                    AI-generated images and text may have usage limits depending on the API providers (e.g., OpenAI,
                    image generation APIs).
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">6. Limitation of Liability</h2>
                <div className="space-y-2 text-gray-700">
                  <p>The site is provided "as is."</p>
                  <p>
                    We are not liable for any direct, indirect, or incidental damages arising from the use of the
                    website or its content.
                  </p>
                  <p>
                    The owners of VisualizeDictionary.com are not responsible for how users (including minors) use the site,
                    including searches for inappropriate or adult content.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">7. Changes to These Terms</h2>
                <p className="text-gray-700">
                  We may update these Terms at any time. Updates will be posted on this page with a new "Last Updated"
                  date.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">8. Contact Us</h2>
                <div className="space-y-2 text-gray-700">
                  <p>If you have questions about these Terms, please reach out to us:</p>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-purple-600" />
                    <span>meaningwithai@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span>https://visualizedictionary.com/</span>
                  </div>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
