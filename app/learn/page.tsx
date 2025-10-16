"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Target, TrendingUp, Star, CheckCircle, Lightbulb, Brain, Rocket } from "lucide-react"

export default function LearnPage() {
  const learningTips = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Use Visual Memory",
      description:
        "Our brain remembers images 60,000 times faster than text. Look at the AI-generated images carefully and try to connect them with the word meaning.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Read Example Sentences",
      description:
        "Don't just memorize definitions. Read the example sentences to understand how the word is used in context. This helps with real-world application.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Practice Daily",
      description:
        "Consistency is key! Use your daily free searches to learn new words every day. Even 5 minutes daily makes a huge difference over time.",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Start Simple",
      description:
        "Begin with words you partially know and build from there. This creates confidence and momentum in your learning journey.",
      color: "from-blue-500 to-cyan-500",
    },
  ]

  const learningStrategies = [
    {
      step: 1,
      title: "Search and Explore",
      description:
        "Look up words you encounter in reading, homework, or everyday life. Curiosity is your best teacher!",
      tips: [
        "Search words from your textbooks",
        "Look up unfamiliar words in articles",
        "Explore synonyms and related words",
      ],
    },
    {
      step: 2,
      title: "Understand Deeply",
      description:
        "Don't just skim the definition. Study the pronunciation, examples, and especially the visual image.",
      tips: ["Say the word out loud", "Read all example sentences", "Study the AI-generated image carefully"],
    },
    {
      step: 3,
      title: "Use It Actively",
      description: "The best way to remember a word is to use it. Try writing sentences or using it in conversation.",
      tips: [
        "Write your own example sentences",
        "Use the word in daily conversation",
        "Create flashcards with the images",
      ],
    },
    {
      step: 4,
      title: "Review Regularly",
      description: "Come back to words you've learned. Repetition strengthens memory and makes vocabulary stick.",
      tips: ["Review words weekly", "Test yourself without looking", "Keep a vocabulary journal"],
    },
  ]

  const ageGroups = [
    {
      age: "Ages 6-10",
      icon: "🎨",
      focus: "Building Foundation",
      description:
        "Focus on basic everyday words and simple concepts. Use the images to make strong visual connections.",
      suggestions: [
        "Learn one new word per day",
        "Focus on words you see around you",
        "Draw your own pictures of words",
        "Make learning a fun daily game",
      ],
    },
    {
      age: "Ages 11-14",
      icon: "📚",
      focus: "Expanding Vocabulary",
      description: "Start learning more complex words from school subjects. Build connections between related words.",
      suggestions: [
        "Learn 2-3 new words daily",
        "Focus on academic vocabulary",
        "Create word families and groups",
        "Use words in your homework",
      ],
    },
    {
      age: "Ages 15-18",
      icon: "🎓",
      focus: "Advanced Mastery",
      description: "Master sophisticated vocabulary for exams and college preparation. Focus on nuanced meanings.",
      suggestions: [
        "Learn 3-5 new words daily",
        "Study advanced academic terms",
        "Understand subtle word differences",
        "Prepare for SAT/ACT vocabulary",
      ],
    },
  ]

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
          <div className="text-6xl mb-4 animate-bounce-slow">🎯</div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Learn{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Smarter, Not Harder
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Master new vocabulary using proven learning techniques combined with AI-powered visual aids
          </p>
        </section>

        {/* Why Visual Learning Works */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Why Visual Learning Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Science-backed reasons why our approach helps you remember words better
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 rounded-2xl border-2 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-5xl mb-4">🧠</div>
                <h3 className="text-2xl font-bold text-gray-800">Better Memory</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Visual information is processed 60,000x faster than text, making words stick in your memory longer.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-2xl font-bold text-gray-800">Faster Learning</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Images create instant understanding. You grasp word meanings 3x faster compared to text-only
                  definitions.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 rounded-2xl border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-teal-50">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-5xl mb-4">💡</div>
                <h3 className="text-2xl font-bold text-gray-800">Deeper Understanding</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Combining text with images activates multiple brain areas, creating stronger neural connections.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Learning Tips */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Top Learning Tips</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert strategies to maximize your vocabulary learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {learningTips.map((tip, index) => (
              <Card
                key={index}
                className="p-8 rounded-2xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <CardContent className="space-y-4 p-0">
                  <div className={`inline-flex p-4 bg-gradient-to-r ${tip.color} rounded-2xl text-white`}>
                    {tip.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">{tip.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Learning Strategy Steps */}
        <section className="space-y-12 bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border-2 border-purple-100">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">4-Step Learning Strategy</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow this proven method to master new vocabulary effectively
            </p>
          </div>

          <div className="space-y-8">
            {learningStrategies.map((strategy, index) => (
              <Card
                key={index}
                className="p-8 rounded-2xl border-2 border-blue-200 shadow-lg bg-gradient-to-r from-white to-blue-50"
              >
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                        {strategy.step}
                      </div>
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="text-2xl font-bold text-gray-800">{strategy.title}</h3>
                      <p className="text-gray-600 text-lg leading-relaxed">{strategy.description}</p>
                      <ul className="space-y-2">
                        {strategy.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Age-Specific Guidance */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Learning by Age Group</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Tailored strategies for different learning stages</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ageGroups.map((group, index) => (
              <Card
                key={index}
                className="p-8 rounded-2xl border-2 border-yellow-200 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-yellow-50 to-orange-50"
              >
                <CardContent className="space-y-6 p-0">
                  <div className="text-center">
                    <div className="text-5xl mb-4">{group.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">{group.age}</h3>
                    <p className="text-purple-600 font-semibold">{group.focus}</p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{group.description}</p>
                  <div className="space-y-3">
                    <h4 className="font-bold text-gray-800">Suggestions:</h4>
                    <ul className="space-y-2">
                      {group.suggestions.map((suggestion, suggIndex) => (
                        <li key={suggIndex} className="flex items-start gap-2">
                          <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Progress Tracking */}
        <section className="space-y-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 border-2 border-blue-200">
          <div className="text-center space-y-4">
            <TrendingUp className="w-16 h-16 text-blue-600 mx-auto" />
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Track Your Progress</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitor your learning journey and celebrate milestones
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 rounded-2xl border-2 border-green-200 bg-white">
              <CardContent className="space-y-4 p-0">
                <h3 className="text-xl font-bold text-gray-800">Set Daily Goals</h3>
                <p className="text-gray-600 leading-relaxed">
                  Start with 3-5 new words per day. Consistency beats intensity when building vocabulary.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-purple-200 bg-white">
              <CardContent className="space-y-4 p-0">
                <h3 className="text-xl font-bold text-gray-800">Keep a Word Journal</h3>
                <p className="text-gray-600 leading-relaxed">
                  Write down new words, their meanings, and create your own example sentences for better retention.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-blue-200 bg-white">
              <CardContent className="space-y-4 p-0">
                <h3 className="text-xl font-bold text-gray-800">Review Weekly</h3>
                <p className="text-gray-600 leading-relaxed">
                  Spend 15 minutes each week reviewing words you've learned. Repetition strengthens memory.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-pink-200 bg-white">
              <CardContent className="space-y-4 p-0">
                <h3 className="text-xl font-bold text-gray-800">Celebrate Milestones</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reached 100 words? Celebrate! Positive reinforcement keeps you motivated on your learning journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-8 py-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">Ready to Start Your Learning Journey?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Apply these strategies today and watch your vocabulary grow!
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
              <Link href="/examples">See Examples</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2025 Visualize Dictionary. Empowering learners with visual vocabulary education.</p>
        </div>
      </footer>
    </div>
  )
}
