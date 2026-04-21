"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Target,
  TrendingUp,
  Star,
  CheckCircle,
  Lightbulb,
  Brain,
  Rocket,
} from "lucide-react";
import Footer from "@/components/footer";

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
  ];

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
      tips: [
        "Say the word out loud",
        "Read all example sentences",
        "Study the AI-generated image carefully",
      ],
    },
    {
      step: 3,
      title: "Use It Actively",
      description:
        "The best way to remember a word is to use it. Try writing sentences or using it in conversation.",
      tips: [
        "Write your own example sentences",
        "Use the word in daily conversation",
        "Create flashcards with the images",
      ],
    },
    {
      step: 4,
      title: "Review Regularly",
      description:
        "Come back to words you've learned. Repetition strengthens memory and makes vocabulary stick.",
      tips: [
        "Review words weekly",
        "Test yourself without looking",
        "Keep a vocabulary journal",
      ],
    },
  ];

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
      description:
        "Start learning more complex words from school subjects. Build connections between related words.",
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
      description:
        "Master sophisticated vocabulary for exams and college preparation. Focus on nuanced meanings.",
      suggestions: [
        "Learn 3-5 new words daily",
        "Study advanced academic terms",
        "Understand subtle word differences",
        "Prepare for SAT/ACT vocabulary",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header handled by root layout or navbar component if imported, but this page has its own header. Updating it. */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            asChild
            className="rounded-xl hover:bg-muted font-medium hover:text-primary"
          >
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
            <Target className="h-8 w-8" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-foreground tracking-tight leading-[1.1]">
              Learn <span className="text-primary italic">Smarter</span>, Not
              Harder
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Master new vocabulary using proven learning techniques combined
              with AI-powered visual aids designed for lasting retention.
            </p>
          </div>
        </section>

        {/* Why Visual Learning Works */}
        <section className="space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground">
              Why Visual Learning Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Science-backed reasons why our visual-first approach helps you
              remember words better than traditional methods.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🧠",
                title: "Better Memory",
                text: "Visual information is processed 60,000x faster than text, making words stick in your long-term memory.",
              },
              {
                icon: "⚡",
                title: "Faster Mastery",
                text: "Images create instant conceptual understanding, allowing you to grasp word meanings 3x faster than text alone.",
              },
              {
                icon: "💡",
                title: "Deeper Connections",
                text: "Combining text with images activates multiple brain areas, creating stronger and more resilient neural pathways.",
              },
            ].map((item, i) => (
              <Card
                key={i}
                className="p-10 rounded-3xl border-border/50 shadow-xl bg-card hover:border-primary/30 transition-all duration-300"
              >
                <CardContent className="space-y-6 p-0 text-center">
                  <div className="text-5xl">{item.icon}</div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-serif font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Learning Strategy Steps */}
        <section className="space-y-16 bg-muted/30 rounded-[3rem] p-12 md:p-20 border border-border/50">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground">
              4-Step Learning Strategy
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow this proven method to master new vocabulary effectively and
              build a powerful lexicon.
            </p>
          </div>

          <div className="grid gap-8 max-w-5xl mx-auto">
            {learningStrategies.map((strategy, index) => (
              <Card
                key={index}
                className="p-10 rounded-3xl border-border/40 shadow-lg bg-card transition-all hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row gap-10">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center text-3xl font-serif font-bold shadow-lg shadow-primary/20">
                        {strategy.step}
                      </div>
                    </div>
                    <div className="flex-1 space-y-6">
                      <h3 className="text-2xl md:text-3xl font-serif font-medium text-foreground">
                        {strategy.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {strategy.description}
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-4">
                        {strategy.tips.map((tip, tipIndex) => (
                          <li
                            key={tipIndex}
                            className="flex items-center gap-3 text-foreground/80"
                          >
                            <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-base">{tip}</span>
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
        <section className="space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground">
              Learning by Age Group
            </h2>
            <p className="text-lg text-muted-foreground">
              Tailored strategies and recommendations for different
              developmental stages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {ageGroups.map((group, index) => (
              <Card
                key={index}
                className="p-10 rounded-3xl border-border/50 shadow-xl bg-card hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                <CardContent className="space-y-8 p-0 flex-1 flex flex-col">
                  <div className="text-center space-y-4">
                    <div className="text-6xl">{group.icon}</div>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-serif font-medium text-foreground">
                        {group.age}
                      </h3>
                      <p className="text-primary font-medium tracking-wide uppercase text-xs">
                        {group.focus}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    {group.description}
                  </p>
                  <div className="space-y-4 pt-4 border-t border-border/50 flex-1">
                    <h4 className="font-medium text-foreground">
                      Daily Goals:
                    </h4>
                    <ul className="space-y-4">
                      {group.suggestions.map((suggestion, suggIndex) => (
                        <li key={suggIndex} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground text-sm leading-relaxed">
                            {suggestion}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-10 py-20 bg-primary rounded-[3rem] text-primary-foreground shadow-2xl shadow-primary/20">
          <div className="space-y-4 max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-serif font-medium">
              Ready to Expand Your Vocabulary?
            </h2>
            <p className="text-xl text-primary-foreground/80">
              Join thousands of learners mastering new words every day with our
              visual dictionary.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 justify-center px-6">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 h-16 px-10 text-lg rounded-2xl shadow-xl transition-all font-medium"
            >
              <Link href="/">Start Searching Now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-accent/30 text-accent h-16 px-10 text-lg rounded-2xl hover:bg-white/50 hover:text-primary transition-all font-medium backdrop-blur-sm"
            >
              <Link href="/example">Explore Examples</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
