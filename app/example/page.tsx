"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Search,
  Sparkles,
  BookOpen,
  Volume2,
  Star,
} from "lucide-react";

export default function ExamplesPage() {
  const [selectedExample, setSelectedExample] = useState<number | null>(null);

  const exampleWords = [
    {
      word: "Elephant",
      pronunciation: "el-uh-fuhnt",
      partOfSpeech: "noun",
      difficulty: "Easy",
      definition:
        "A very large gray animal with a long trunk, big ears, and tusks. Elephants are the largest land animals on Earth!",
      examples: [
        "The elephant used its trunk to spray water.",
        "We saw a baby elephant at the zoo.",
        "Elephants are very intelligent and have excellent memories.",
      ],
      imageUrl: "/images/elephant_vd.png",
      ageGroup: "6-10",
      color: "from-blue-400 to-blue-600",
    },
    {
      word: "Photosynthesis",
      pronunciation: "foh-toh-sin-thuh-sis",
      partOfSpeech: "noun",
      difficulty: "Medium",
      definition:
        "The process by which green plants use sunlight, water, and carbon dioxide to make their own food and release oxygen.",
      examples: [
        "Plants create energy through photosynthesis.",
        "Chlorophyll is essential for photosynthesis to occur.",
        "During photosynthesis, plants absorb carbon dioxide from the air.",
      ],
      imageUrl: "/images/photosynthesis_vd.png",
      ageGroup: "11-14",
      color: "from-green-400 to-green-600",
    },
    {
      word: "Resilience",
      pronunciation: "ri-zil-yuhns",
      partOfSpeech: "noun",
      difficulty: "Hard",
      definition:
        "The ability to recover quickly from difficulties or adapt well to challenges. It means bouncing back when things get tough.",
      examples: [
        "Her resilience helped her overcome many obstacles.",
        "Building resilience is important for mental health.",
        "The community showed great resilience after the natural disaster.",
      ],
      imageUrl: "/images/Resilience_vd.png",
      ageGroup: "15-18",
      color: "from-purple-400 to-purple-600",
    },
    {
      word: "Butterfly",
      pronunciation: "buht-er-flahy",
      partOfSpeech: "noun",
      difficulty: "Easy",
      definition:
        "A beautiful flying insect with large, colorful wings. Butterflies start life as caterpillars before transforming.",
      examples: [
        "A colorful butterfly landed on the flower.",
        "Butterflies help plants by spreading pollen.",
        "We watched butterflies in the garden.",
      ],
      imageUrl: "/images/Butterfly_vd.png",
      ageGroup: "6-10",
      color: "from-pink-400 to-pink-600",
    },
    {
      word: "Democracy",
      pronunciation: "dih-mok-ruh-see",
      partOfSpeech: "noun",
      difficulty: "Medium",
      definition:
        "A system of government where citizens have the power to choose their leaders through voting and participate in decision-making.",
      examples: [
        "Democracy allows people to vote for their representatives.",
        "Freedom of speech is an important part of democracy.",
        "In a democracy, everyone's voice should be heard.",
      ],
      imageUrl: "/images/Democracy _vd.png",
      ageGroup: "11-14",
      color: "from-blue-400 to-indigo-600",
    },
    {
      word: "Perseverance",
      pronunciation: "pur-suh-veer-uhns",
      partOfSpeech: "noun",
      difficulty: "Hard",
      definition:
        "Continued effort to achieve something despite difficulties, failure, or opposition. It means never giving up on your goals.",
      examples: [
        "His perseverance led him to finally master the skill.",
        "Success often requires years of perseverance.",
        "The athlete's perseverance paid off when she won the championship.",
      ],
      imageUrl: "/images/Perseverance_vd.png",
      ageGroup: "15-18",
      color: "from-orange-400 to-red-600",
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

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

      <main className="container mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-6 animate-fade-in">
          <div className="text-6xl mb-4 animate-bounce-slow">✨</div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Example{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Word Searches
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See how our AI transforms words into visual learning experiences
            with definitions, examples, and beautiful illustrations
          </p>
        </section>

        {/* How It Looks Section */}
        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
              What You'll Get
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every search includes comprehensive information to help you truly
              understand the word
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 text-center">
              <CardContent className="p-0 space-y-3">
                <div className="w-12 h-12 bg-blue-500 rounded-xl mx-auto flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">
                  Clear Definition
                </h3>
                <p className="text-gray-600 text-sm">
                  Simple, age-appropriate explanations
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 text-center">
              <CardContent className="p-0 space-y-3">
                <div className="w-12 h-12 bg-purple-500 rounded-xl mx-auto flex items-center justify-center">
                  <Volume2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">
                  Pronunciation
                </h3>
                <p className="text-gray-600 text-sm">
                  Learn how to say it correctly
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-teal-50 text-center">
              <CardContent className="p-0 space-y-3">
                <div className="w-12 h-12 bg-green-500 rounded-xl mx-auto flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">
                  Example Sentences
                </h3>
                <p className="text-gray-600 text-sm">
                  See the word used in context
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 text-center">
              <CardContent className="p-0 space-y-3">
                <div className="w-12 h-12 bg-yellow-500 rounded-xl mx-auto flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">AI Image</h3>
                <p className="text-gray-600 text-sm">
                  Visual representation to remember
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Example Words Grid */}
        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
              Try These Examples
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Click on any word to see the complete learning experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exampleWords.map((example, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 rounded-2xl border-2 ${
                  selectedExample === index
                    ? "border-purple-400 shadow-2xl scale-105"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-xl hover:scale-102"
                }`}
                onClick={() =>
                  setSelectedExample(selectedExample === index ? null : index)
                }
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle
                        className={`text-2xl font-bold bg-gradient-to-r ${example.color} bg-clip-text text-transparent mb-2`}
                      >
                        {example.word}
                      </CardTitle>
                      <p className="text-gray-500 text-sm font-mono">
                        {example.pronunciation}
                      </p>
                    </div>
                    <Badge className={getDifficultyColor(example.difficulty)}>
                      {example.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden">
                    <Image
                      src={example.imageUrl || "/placeholder.svg"}
                      alt={example.word}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-xs">
                      {example.partOfSpeech}
                    </Badge>
                    <Badge variant="outline" className="text-xs ml-2">
                      Ages {example.ageGroup}
                    </Badge>
                  </div>
                  {selectedExample === index && (
                    <div className="space-y-4 animate-fade-in">
                      <div>
                        <h4 className="font-bold text-gray-800 mb-2">
                          Definition:
                        </h4>
                        <p className="text-gray-600 leading-relaxed">
                          {example.definition}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 mb-2">
                          Examples:
                        </h4>
                        <ul className="space-y-2">
                          {example.examples.map((ex, exIndex) => (
                            <li
                              key={exIndex}
                              className="text-gray-600 text-sm flex items-start gap-2"
                            >
                              <span className="text-purple-500 mt-1">•</span>
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 border-2 border-blue-200">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
              Why This Works Better
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compared to traditional dictionaries, our visual approach helps
              students learn faster and remember longer
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 rounded-2xl border-2 border-green-200 bg-white">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-4xl mb-2">🎯</div>
                <h3 className="font-bold text-xl text-gray-800">
                  3x Faster Learning
                </h3>
                <p className="text-gray-600">
                  Visual learning helps students understand and remember words
                  in one-third the time
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-purple-200 bg-white">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-4xl mb-2">💡</div>
                <h3 className="font-bold text-xl text-gray-800">
                  Better Retention
                </h3>
                <p className="text-gray-600">
                  Students remember 65% more vocabulary when learning with
                  images versus text alone
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 rounded-2xl border-2 border-blue-200 bg-white">
              <CardContent className="space-y-4 p-0 text-center">
                <div className="text-4xl mb-2">✨</div>
                <h3 className="font-bold text-xl text-gray-800">
                  More Engaging
                </h3>
                <p className="text-gray-600">
                  AI-generated images make learning fun and keep students
                  motivated to explore more words
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Try It Yourself CTA */}
        <section className="text-center space-y-8 py-12">
          <div className="inline-block p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl">
            <Search className="w-16 h-16 text-white" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800">
            Ready to Try It Yourself?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start learning with your own words today! Get 5 free searches every
            day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/">Search Your First Word</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg rounded-2xl border-2 border-gray-300 hover:border-gray-400 transition-all bg-transparent"
            >
              <Link href="/learn">Learn More Tips</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>
            &copy; 2025 Visualize Dictionary. Visual vocabulary learning for
            everyone.
          </p>
        </div>
      </footer>
    </div>
  );
}
