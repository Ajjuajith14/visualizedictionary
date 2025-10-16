"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Sparkles, Heart, Zap, Users, Globe, BookOpen, Target, Award, Lightbulb } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Visualize Dictionary
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 space-y-20">
        {/* Hero Section */}
        <section className="text-center space-y-6 animate-fade-in">
          <div className="inline-block">
            <div className="text-6xl mb-4 animate-bounce-slow">📚</div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Visualize Dictionary
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing how children learn vocabulary by combining the power of artificial intelligence with
            beautiful visual storytelling.
          </p>
        </section>

        {/* Mission Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-slide-in-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              <Target className="w-4 h-4" />
              Our Mission
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Making Learning Fun and Visual</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every child learns differently. We believe that combining words with stunning AI-generated images creates
              powerful memory connections that traditional dictionaries simply can't match.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our mission is to make vocabulary learning an exciting adventure, not a boring chore. We want every child
              to fall in love with words and expand their language skills naturally.
            </p>
          </div>
          <Card className="p-8 rounded-3xl border-2 border-blue-200 shadow-xl bg-gradient-to-br from-blue-50 to-purple-50 animate-slide-in-right">
            <CardContent className="space-y-6 p-0">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500 rounded-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">AI-Powered Learning</h3>
                  <p className="text-gray-600">
                    Cutting-edge artificial intelligence generates child-friendly definitions and beautiful
                    illustrations instantly.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500 rounded-xl">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">Made with Love</h3>
                  <p className="text-gray-600">
                    Every feature is designed with children's learning needs and safety in mind.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-500 rounded-xl">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">Instant Results</h3>
                  <p className="text-gray-600">
                    Get comprehensive word explanations and visual aids in seconds, keeping young learners engaged.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Why Choose Us Section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Why Choose Visualize Dictionary?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're not just another dictionary. We're a complete visual learning experience designed specifically for
              young minds.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 rounded-2xl border-2 border-green-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300 bg-gradient-to-br from-green-50 to-blue-50">
              <CardContent className="space-y-4 p-0">
                <div className="p-4 bg-green-500 rounded-2xl w-fit">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Age-Appropriate Content</h3>
                <p className="text-gray-600 leading-relaxed">
                  All definitions and examples are carefully crafted to be understandable and engaging for children ages
                  6-18.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="space-y-4 p-0">
                <div className="p-4 bg-purple-500 rounded-2xl w-fit">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Visual Learning</h3>
                <p className="text-gray-600 leading-relaxed">
                  Beautiful AI-generated images help children visualize words, creating stronger memory connections and
                  faster learning.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300 bg-gradient-to-br from-blue-50 to-purple-50">
              <CardContent className="space-y-4 p-0">
                <div className="p-4 bg-blue-500 rounded-2xl w-fit">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Built for Students</h3>
                <p className="text-gray-600 leading-relaxed">
                  Designed specifically for homework help, test preparation, and everyday vocabulary building for
                  students of all levels.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="space-y-12 bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border-2 border-blue-100">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Learning new words has never been easier</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-800">Type a Word</h3>
              <p className="text-gray-600">Enter any word you want to learn about</p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-800">AI Analyzes</h3>
              <p className="text-gray-600">Our AI instantly understands the word</p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-800">Get Results</h3>
              <p className="text-gray-600">Receive definitions, examples, and images</p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                4
              </div>
              <h3 className="text-xl font-bold text-gray-800">Learn & Remember</h3>
              <p className="text-gray-600">Visual memory helps you never forget</p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 rounded-2xl border-2 border-yellow-200 shadow-lg bg-gradient-to-br from-yellow-50 to-orange-50">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-yellow-600" />
                  <h3 className="text-2xl font-bold text-gray-800">Quality Education</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We prioritize accuracy and educational value in every definition, example, and image we generate.
                  Learning should be both fun and correct.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-green-200 shadow-lg bg-gradient-to-br from-green-50 to-teal-50">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-3">
                  <Lightbulb className="w-8 h-8 text-green-600" />
                  <h3 className="text-2xl font-bold text-gray-800">Innovation</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We continuously improve our AI technology to provide the best possible learning experience for
                  children and students worldwide.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-blue-200 shadow-lg bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-3">
                  <Heart className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-800">Child Safety</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Every piece of content is designed with children's safety in mind. We filter all outputs to ensure
                  age-appropriate material.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-purple-200 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-purple-600" />
                  <h3 className="text-2xl font-bold text-gray-800">Accessibility</h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Quality education should be accessible to everyone. That's why we offer free daily searches to all
                  users.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-8 py-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Ready to Start Learning?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of students already expanding their vocabulary with AI-powered visual learning
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/">Start Learning Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg rounded-2xl border-2 border-gray-300 hover:border-gray-400 transition-all bg-transparent"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2025 Visualize Dictionary. Making vocabulary learning fun and visual.</p>
        </div>
      </footer>
    </div>
  )
}
