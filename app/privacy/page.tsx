"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Shield, Mail, Globe } from "lucide-react"

export default function PrivacyPolicyPage() {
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
        <Card className="shadow-xl rounded-3xl border-2 border-blue-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Shield className="w-12 h-12 text-blue-600" />
            </div>
            <CardTitle className="text-3xl font-bold font-playful text-blue-700">Privacy Policy</CardTitle>
            <p className="text-gray-600 font-playful">
              Effective Date: August 27, 2025
              <br />
              Last Updated: August 27, 2025
            </p>
          </CardHeader>

          <CardContent className="prose prose-blue max-w-none p-8 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              VisualizeDictionary.com ("we", "our", or "us") provides an online educational tool that helps learners discover
              word meanings, examples, and AI-generated images.
            </p>

            <p className="text-gray-700 leading-relaxed">
              We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains
              what we collect, how we use it, and your rights.
            </p>

            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">1. Information We Collect</h2>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Information you provide:</strong> When you submit feedback or contact us, we may collect
                    your name, email, and message.
                  </p>
                  <p>
                    <strong>Automatically collected information:</strong> We may collect technical details (such as IP
                    address, browser type, and device information) for site performance and analytics.
                  </p>
                  <p>
                    <strong>Usage data:</strong> We may store the words you search for, to improve the service and
                    prevent abuse.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">2. How We Use Your Information</h2>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>To provide definitions, examples, and images for your word searches.</li>
                  <li>To improve our service and make the site more useful.</li>
                  <li>To respond to your messages or feedback.</li>
                  <li>To maintain site security and prevent misuse.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">3. Sharing of Information</h2>
                <div className="space-y-2 text-gray-700">
                  <p>We do not sell or rent your personal data.</p>
                  <p>
                    We may share limited data with trusted third-party services we use (e.g., Supabase for database
                    storage, OpenAI for language responses, and image-generation providers) solely to provide the
                    service.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">4. Data Security</h2>
                <p className="text-gray-700">
                  We use secure hosting and modern security practices to keep your data safe. However, no system is 100%
                  secure, and we cannot guarantee absolute protection.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">5. Children's Privacy</h2>
                <div className="space-y-2 text-gray-700">
                  <p>Our site is intended as an educational tool for young learners.</p>
                  <p>
                    We do not knowingly collect personal information from children under 13 without parental consent.
                  </p>
                  <p>Parents/guardians are responsible for supervising their child's activity.</p>
                  <p>
                    We are not responsible if children search for adult, offensive, or otherwise inappropriate content
                    on the site.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">6. Disclaimer of Accuracy</h2>
                <div className="space-y-2 text-gray-700">
                  <p>The definitions, examples, and images shown are generated with the help of AI.</p>
                  <p>
                    We cannot guarantee that all results are 100% true, accurate, or aligned with official dictionary
                    sources.
                  </p>
                  <p>
                    This site is for educational purposes only and should not be considered a replacement for certified
                    reference materials.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">7. Your Rights</h2>
                <p className="text-gray-700">
                  Depending on your location, you may have rights to access, update, or delete your personal
                  information. You can contact us at meaningwithai@gmail.com for requests.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-800 mb-3">8. Contact Us</h2>
                <div className="space-y-2 text-gray-700">
                  <p>If you have any questions about this Privacy Policy, contact us at:</p>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <span>meaningwithai@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-600" />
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
